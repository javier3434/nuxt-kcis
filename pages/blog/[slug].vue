<template>
  <div class="blog-post-page">
    <div class="container mx-auto px-4 py-8">
      <div v-if="pending" class="loading-state">
        <div class="animate-pulse">
          <div class="h-8 bg-gray-200 rounded w-3/4 mb-4"></div>
          <div class="h-4 bg-gray-200 rounded w-1/2 mb-8"></div>
          <div class="space-y-4">
            <div class="h-4 bg-gray-200 rounded"></div>
            <div class="h-4 bg-gray-200 rounded w-5/6"></div>
            <div class="h-4 bg-gray-200 rounded w-4/5"></div>
          </div>
        </div>
      </div>

      <div v-else-if="error" class="error-state">
        <div class="bg-red-50 border border-red-200 rounded-lg p-6 text-center">
          <h2 class="text-xl font-semibold text-red-800 mb-2">文章加载失败</h2>
          <p class="text-red-600 mb-4">{{ error.message || '未知错误' }}</p>
          <NuxtLink 
            to="/blog" 
            class="inline-flex items-center px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors"
          >
            返回博客列表
          </NuxtLink>
        </div>
      </div>

      <article v-else-if="post" class="blog-post">
        <!-- 文章头部 -->
        <header class="post-header mb-8">
          <div class="mb-4">
            <NuxtLink 
              to="/blog"
              class="inline-flex items-center text-blue-600 hover:text-blue-800 transition-colors"
            >
              <svg class="w-4 h-4 mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M15 19l-7-7 7-7"></path>
              </svg>
              返回博客
            </NuxtLink>
          </div>

          <h1 class="text-4xl font-bold text-gray-900 mb-4">
            {{ post.title }}
          </h1>

          <div class="post-meta flex flex-wrap items-center gap-4 text-sm text-gray-600 mb-6">
            <div v-if="post.publishDate" class="flex items-center">
              <svg class="w-4 h-4 mr-1" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M8 7V3m8 4V3m-9 8h10M5 21h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v12a2 2 0 002 2z"></path>
              </svg>
              {{ formatDate(post.publishDate) }}
            </div>

            <div v-if="post.category" class="flex items-center">
              <svg class="w-4 h-4 mr-1" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M7 7h.01M7 3h5c.512 0 1.024.195 1.414.586l7 7a2 2 0 010 2.828l-7 7a2 2 0 01-2.828 0l-7-7A1.994 1.994 0 013 12V7a4 4 0 014-4z"></path>
              </svg>
              {{ post.category }}
            </div>

            <div v-if="post.author" class="flex items-center">
              <svg class="w-4 h-4 mr-1" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M16 7a4 4 0 11-8 0 4 4 0 018 0zM12 14a7 7 0 00-7 7h14a7 7 0 00-7-7z"></path>
              </svg>
              {{ post.author }}
            </div>
          </div>

          <div v-if="post.tags && post.tags.length > 0" class="post-tags mb-6">
            <div class="flex flex-wrap gap-2">
              <span
                v-for="tag in post.tags"
                :key="tag"
                class="inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium bg-blue-100 text-blue-800"
              >
                {{ tag }}
              </span>
            </div>
          </div>

          <div v-if="post.summary" class="post-summary">
            <p class="text-lg text-gray-600 leading-relaxed">
              {{ post.summary }}
            </p>
          </div>
        </header>

        <!-- 文章内容 -->
        <div class="bg-white rounded-lg p-8 shadow-sm prose prose-lg max-w-none">
          <NotionRenderer :blocks="content" />
        </div>
      </article>
    </div>
  </div>
</template>

<script setup>
const route = useRoute()
const slug = route.params.slug

// 导入配置文件获取NotionID
import BLOG from '~/blog.config.js';
const notionPageId = BLOG.NOTION_PAGE_ID;

// 使用服务端数据获取
const { data, pending, error } = await useFetch(`/api/notion/posts/${slug}`, {
  // 使用SSR模式，确保服务端渲染
  server: true,
  // 缓存策略，相同slug复用缓存数据
  key: `post-${slug}-${notionPageId}`,
  // 服务端缓存，避免多次请求同一数据
  cache: 'cache',
  // 添加notionId查询参数
  query: {
    notionId: notionPageId
  }
})

const post = computed(() => data.value?.data?.post)
const content = computed(() => data.value?.data?.content)

// 设置页面元数据
useHead({
  title: computed(() => post.value?.title ? `${post.value.title} - KCIS Blog` : 'KCIS Blog'),
  meta: [
    {
      name: 'description',
      content: computed(() => post.value?.summary || 'KCIS Blog Post')
    }
  ]
})

// 格式化日期
const formatDate = (dateString) => {
  if (!dateString) return ''
  
  try {
    const date = new Date(dateString)
    return date.toLocaleDateString('zh-CN', {
      year: 'numeric',
      month: 'long',
      day: 'numeric'
    })
  } catch (e) {
    return dateString
  }
}

// 如果文章不存在，抛出404错误
if (!pending.value && !post.value) {
  throw createError({
    statusCode: 404,
    statusMessage: 'Post Not Found'
  })
}
</script>

<style scoped>
.blog-post-page {
  min-height: 100vh;
  background-color: rgb(249 250 251);
}

.post-header {
  border-bottom: 1px solid rgb(229 231 235);
  padding-bottom: 2rem;
}

.loading-state {
  max-width: 56rem;
  margin-left: auto;
  margin-right: auto;
  padding: 2rem;
}

.error-state {
  max-width: 42rem;
  margin-left: auto;
  margin-right: auto;
}

/* Prose样式覆盖 */
:deep(.prose) {
  color: rgb(31 41 55);
}

:deep(.prose h1) {
  font-size: 1.875rem;
  line-height: 2.25rem;
  font-weight: 700;
  color: rgb(17 24 39);
  margin-top: 2rem;
  margin-bottom: 1rem;
}

:deep(.prose h2) {
  font-size: 1.5rem;
  line-height: 2rem;
  font-weight: 700;
  color: rgb(17 24 39);
  margin-top: 1.5rem;
  margin-bottom: 0.75rem;
}

:deep(.prose h3) {
  font-size: 1.25rem;
  line-height: 1.75rem;
  font-weight: 700;
  color: rgb(17 24 39);
  margin-top: 1rem;
  margin-bottom: 0.5rem;
}

:deep(.prose p) {
  margin-bottom: 1rem;
  line-height: 1.625;
}

:deep(.prose a) {
  color: rgb(37 99 235);
  text-decoration-line: underline;
}

:deep(.prose a:hover) {
  color: rgb(30 64 175);
}

:deep(.prose code) {
  background-color: rgb(243 244 246);
  padding-left: 0.25rem;
  padding-right: 0.25rem;
  padding-top: 0.125rem;
  padding-bottom: 0.125rem;
  border-radius: 0.25rem;
  font-size: 0.875rem;
  line-height: 1.25rem;
  font-family: ui-monospace, SFMono-Regular, "SF Mono", Menlo, Monaco, Consolas, "Liberation Mono", "Courier New", monospace;
}

:deep(.prose pre) {
  background-color: rgb(17 24 39);
  color: rgb(243 244 246);
  padding: 1rem;
  border-radius: 0.5rem;
  overflow-x: auto;
}

:deep(.prose blockquote) {
  border-left: 4px solid rgb(59 130 246);
  padding-left: 1rem;
  font-style: italic;
  color: rgb(55 65 81);
}

:deep(.prose ul) {
  list-style-type: disc;
  list-style-position: inside;
  margin-bottom: 1rem;
}

:deep(.prose ol) {
  list-style-type: decimal;
  list-style-position: inside;
  margin-bottom: 1rem;
}

:deep(.prose li) {
  margin-bottom: 0.25rem;
}
</style>
