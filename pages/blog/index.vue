<template>
  <div class="min-h-screen bg-gray-50">
    <div class="container mx-auto px-4 py-8">
      <div class="mb-10">
        <h1 class="text-4xl font-bold text-gray-900 mb-2">博客文章</h1>
        <p class="text-lg text-gray-600">查看我们的最新文章和资讯</p>
      </div>

      <!-- 搜索和筛选区域 -->
      <div class="mb-8 bg-white p-6 rounded-lg shadow-sm">
        <div class="flex flex-wrap gap-4 mb-4">
          <div class="flex-1 min-w-[200px]">
            <input
              v-model="searchQuery"
              type="text"
              placeholder="搜索文章..."
              class="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
              @keyup.enter="fetchPosts(1)"
            />
          </div>
          <div class="w-full md:w-auto">
            <select
              v-model="selectedCategory"
              class="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
              @change="fetchPosts(1)"
            >
              <option value="">所有分类</option>
              <option
                v-for="category in categories"
                :key="category"
                :value="category"
              >
                {{ category }}
              </option>
            </select>
          </div>
          <div class="w-full md:w-auto">
            <select
              v-model="selectedTag"
              class="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
              @change="fetchPosts(1)"
            >
              <option value="">所有标签</option>
              <option v-for="tag in tags" :key="tag" :value="tag">
                {{ tag }}
              </option>
            </select>
          </div>
          <button
            class="px-6 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors"
            @click="fetchPosts(1)"
          >
            搜索
          </button>
        </div>
      </div>

      <!-- 加载状态 -->
      <div v-if="pending" class="animate-pulse space-y-6">
        <div v-for="i in 3" :key="i" class="bg-white p-6 rounded-lg shadow-sm">
          <div class="h-6 bg-gray-200 rounded w-1/3 mb-4"></div>
          <div class="h-4 bg-gray-200 rounded w-3/4 mb-2"></div>
          <div class="h-4 bg-gray-200 rounded w-1/2"></div>
        </div>
      </div>

      <!-- 错误状态 -->
      <div
        v-else-if="error"
        class="bg-red-50 border border-red-200 rounded-lg p-6 text-center"
      >
        <h2 class="text-xl font-semibold text-red-800 mb-2">获取文章失败</h2>
        <p class="text-red-600 mb-4">{{ error.message || "未知错误" }}</p>
        <button
          class="px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors"
          @click="fetchPosts()"
        >
          重试
        </button>
      </div>

      <!-- 没有文章 -->
      <div
        v-else-if="!posts.length"
        class="bg-yellow-50 border border-yellow-200 rounded-lg p-6 text-center"
      >
        <h2 class="text-xl font-semibold text-yellow-800 mb-2">暂无文章</h2>
        <p class="text-yellow-700">
          没有找到符合条件的文章，请尝试调整搜索条件或查看其他分类。
        </p>
      </div>

      <!-- 文章列表 -->
      <div v-else class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        <div
          v-for="post in posts"
          :key="post.id"
          class="bg-white rounded-lg shadow-sm overflow-hidden hover:shadow-md transition-shadow"
        >
          <NuxtLink :to="`/blog/${post.slug}`">
            <div v-if="post.featuredImage" class="aspect-video overflow-hidden">
              <img
                :src="post.featuredImage"
                :alt="post.title"
                class="w-full h-full object-cover hover:scale-105 transition-transform duration-300"
              />
            </div>
            <div class="p-6">
              <div class="flex items-center gap-2 mb-3">
                <span
                  v-if="post.category"
                  class="px-2 py-1 text-xs font-medium bg-blue-100 text-blue-800 rounded-full"
                >
                  {{ post.category }}
                </span>
                <span class="text-sm text-gray-500">
                  {{ formatDate(post.publishDate) }}
                </span>
              </div>
              <h3 class="text-xl font-bold text-gray-900 mb-2">
                {{ post.title }}
              </h3>
              <p v-if="post.summary" class="text-gray-600 line-clamp-2 mb-4">
                {{ post.summary }}
              </p>
              <div class="flex flex-wrap gap-2">
                <span
                  v-for="tag in post.tags"
                  :key="tag"
                  class="text-xs bg-gray-100 text-gray-800 px-2 py-1 rounded"
                >
                  {{ tag }}
                </span>
              </div>
            </div>
          </NuxtLink>
        </div>
      </div>

      <!-- 分页控件 -->
      <div v-if="totalPages > 1" class="mt-8 flex justify-center">
        <div class="flex space-x-1">
          <button
            v-for="pageNum in paginationArray"
            :key="pageNum"
            class="px-4 py-2 rounded-md"
            :class="
              currentPage === pageNum
                ? 'bg-blue-600 text-white'
                : 'bg-gray-200 hover:bg-gray-300 text-gray-700'
            "
            @click="fetchPosts(pageNum)"
          >
            {{ pageNum }}
          </button>
        </div>
      </div>
    </div>
  </div>
</template>

<script setup>
const searchQuery = ref("");
const selectedCategory = ref("");
const selectedTag = ref("");
const currentPage = ref(1);
const perPage = ref(12);
const pending = ref(false);
const error = ref(null);

// 使用Nuxt的服务端数据获取 - 初始数据
import BLOG from '~/blog.config.js';

// 确保NotionID已设置
const notionPageId = BLOG.NOTION_PAGE_ID;
if (!notionPageId) {
  console.error('错误：未设置Notion ID，请检查.env文件或blog.config.js');
  error.value = new Error('未设置Notion ID');
}

const { data: initialData } = await useFetch('/api/notion/posts', {
  query: { notionId: notionPageId }
});
const { data: categoriesData } = await useFetch('/api/notion/categories', {
  query: { notionId: notionPageId }
});
const { data: tagsData } = await useFetch('/api/notion/tags', {
  query: { notionId: notionPageId }
});

// 从服务器响应中提取数据
const posts = ref(initialData.value?.success ? initialData.value.data.posts : []);
const totalItems = ref(initialData.value?.success ? initialData.value.data.total : 0);
const totalPages = ref(Math.ceil(totalItems.value / perPage.value));
const categories = ref(categoriesData.value?.success ? categoriesData.value.data : []);
const tags = ref(tagsData.value?.success ? tagsData.value.data : []);

// 计算分页导航数组
const paginationArray = computed(() => {
  const arr = [];
  for (let i = 1; i <= totalPages.value; i++) {
    arr.push(i);
  }
  return arr;
});

// 获取文章列表
async function fetchPosts(page = currentPage.value) {
  try {
    pending.value = true;
    error.value = null;
    currentPage.value = page;

    const params = new URLSearchParams();
    params.append("page", page);
    params.append("limit", perPage.value);
    // 添加notionId参数
    params.append("notionId", notionPageId);

    if (searchQuery.value) {
      params.append("search", searchQuery.value);
    }

    if (selectedCategory.value) {
      params.append("category", selectedCategory.value);
    }

    if (selectedTag.value) {
      params.append("tag", selectedTag.value);
    }

    const { data } = await useFetch(`/api/notion/posts?${params.toString()}`);

    if (data.value?.success) {
      posts.value = data.value.data.posts;
      totalItems.value = data.value.data.total;
      totalPages.value = Math.ceil(totalItems.value / perPage.value);
    } else {
      error.value = new Error("获取文章失败");
    }
  } catch (err) {
    error.value = err;
    console.error("获取文章列表失败:", err);
  } finally {
    pending.value = false;
  }
}

// 获取分类
async function fetchCategories() {
  try {
    const { data } = await useFetch("/api/notion/categories");
    if (data.value?.success) {
      categories.value = data.value.data;
    }
  } catch (err) {
    console.error("获取分类失败:", err);
  }
}

// 获取标签
async function fetchTags() {
  try {
    const { data } = await useFetch("/api/notion/tags");
    if (data.value?.success) {
      tags.value = data.value.data;
    }
  } catch (err) {
    console.error("获取标签失败:", err);
  }
}

// 格式化日期
function formatDate(dateString) {
  if (!dateString) return "";

  try {
    const date = new Date(dateString);
    return date.toLocaleDateString("zh-CN", {
      year: "numeric",
      month: "long",
      day: "numeric",
    });
  } catch (e) {
    return dateString;
  }
}

// 页面已经在服务端完成数据初始化，不需要在onMounted中请求数据

// 设置页面元数据
useHead({
  title: "KCIS 博客",
  meta: [
    {
      name: "description",
      content: "KCIS的博客文章和最新资讯",
    },
  ],
});
</script>
