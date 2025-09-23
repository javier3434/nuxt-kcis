<script setup>
import { onMounted, nextTick } from "vue";
import ImageWithFallback from "~/components/ui/ImageWithFallback.vue";

definePageMeta({
  layout: "default",
});
useHead({
  title: useI18n().t("nav.services"),
});

// 用于追踪当前活动菜单项
const activeSection = ref("2022");

// 格式化数字（添加千分位分隔符）
const formatNumber = (num) => {
  return parseFloat(num).toLocaleString();
};

// 格式化价格（转换为亿）
const formatPrice = (price) => {
  const priceInYi = parseFloat(price) / 100000000;
  return priceInYi.toFixed(0);
  // return parseFloat(price).toLocaleString();
};

// 处理鼠标悬停事件
const startAutoplay = (project,index,projectIndex) => {
  console.log('%c@@@@project,index','background: gray; color: white; font-size: 16px;',project,index,projectIndex);
  console.log('%c@@@@navigationItems.value[index].children[projectIndex]','background: gray; color: white; font-size: 16px;',navigationItems.value[index].children[projectIndex]);
  navigationItems.value[index].children[projectIndex].isHovered = true;
};

const stopAutoplay = (project,index,projectIndex) => {
  navigationItems.value[index].children[projectIndex].isHovered = false;
};

// 处理导航点击事件
const scrollToSection = (sectionId) => {
  const element = document.getElementById(sectionId);
  if (element) {
    element.scrollIntoView({ behavior: "smooth" });
    activeSection.value = sectionId;
  }
};

// 监听滚动事件以更新活动菜单项
const setupScrollSpy = () => {
  if (process.client) {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            activeSection.value = entry.target.id;
          }
        });
      },
      { threshold: 0.5 } // 当元素有50%进入视口时触发
    );

    // 监听所有内容区域
    const sections = document.querySelectorAll("section[id]");
    sections.forEach((section) => {
      observer.observe(section);
    });
  }
};

// 在组件挂载后设置滚动监听
onMounted(() => {
  setupScrollSpy();
});

// 导航菜单数据
const navigationItems = ref([
  {
    id: "2022",
    title: "2022",
    children: [
      {
        companyName: "AirKing（台灣）",
        location: "頭頓周德工業區",
        dimension: "29645",
        price: "60000000000",
        duty: "工程顧問、工程監造",
        isHovered: false,
        images: [
          "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcR2DNexLaZ6i4IaLXYT8e7AsK3BkMvis_f7iw&s",
          "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRo9ZMzEIOwklMVioIiJBYnUZ9VVh0uwcHpDA&s",
          "https://www.investopedia.com/thmb/QYWqTkyDW-yfpVsjmAP0Mf2bw2Y=/1500x0/filters:no_upscale():max_bytes(150000):strip_icc()/project-management.asp-Final-0c4cd7f77aad40228e7311783c27f728.png",
          "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcR2DNexLaZ6i4IaLXYT8e7AsK3BkMvis_f7iw&s",
          "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRo9ZMzEIOwklMVioIiJBYnUZ9VVh0uwcHpDA&s",
          "https://www.investopedia.com/thmb/QYWqTkyDW-yfpVsjmAP0Mf2bw2Y=/1500x0/filters:no_upscale():max_bytes(150000):strip_icc()/project-management.asp-Final-0c4cd7f77aad40228e7311783c27f728.png",
          "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcR2DNexLaZ6i4IaLXYT8e7AsK3BkMvis_f7iw&s",
          "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRo9ZMzEIOwklMVioIiJBYnUZ9VVh0uwcHpDA&s",
          "https://www.investopedia.com/thmb/QYWqTkyDW-yfpVsjmAP0Mf2bw2Y=/1500x0/filters:no_upscale():max_bytes(150000):strip_icc()/project-management.asp-Final-0c4cd7f77aad40228e7311783c27f728.png",
        ],
      },
    ],
  },
  // {
  //   id: "2023",
  //   title: "2023",
  //   children: [
  //     {
  //       companyName: "BOSS(台灣)",
  //       location: "同奈松梅工業區",
  //       dimension: "14755",
  //       price: "60000000000",
  //       duty: "工程顧問、工程監造",
  //       images: [],
  //     },
  //     {
  //       companyName: "JEHONG(台灣)",
  //       location: "南定亮東工業區",
  //       dimension: "30600",
  //       price: "60000000000",
  //       duty: "工程顧問、工程監造",
  //       images: [],
  //     },
  //   ],
  // },
  // {
  //   id: "2024",
  //   title: "2024",
  //   children: [
  //     {
  //       companyName: "佳智科技(台灣)",
  //       location: "永福霸善工業區",
  //       dimension: "15013.7",
  //       price: "120000000000",
  //       duty: "工程顧問、工程監造、買廠驗收",
  //       images: [],
  //     },
  //     {
  //       companyName: "茂新科技(台灣)",
  //       location: "平陽北新淵工業區",
  //       dimension: "55666.02",
  //       price: "60000000000",
  //       duty: "結構審查、機電設計",
  //       images: [],
  //     },
  //     {
  //       companyName: "亞台富士(台灣)",
  //       location: "同奈隆城工業區",
  //       dimension: "27174.3",
  //       price: "120000000000",
  //       duty: "工程顧問",
  //       images: [],
  //     },
  //   ],
  // },
  // {
  //   id: "2025",
  //   title: "2025",
  //   children: [
  //     {
  //       companyName: "嘉恆電子(台灣)",
  //       location: "北寧工業區",
  //       dimension: "10600",
  //       price: "80000000000",
  //       duty: "工程顧問、工程監造",
  //       images: [],
  //     },
  //     {
  //       companyName: "正文科技(台灣)",
  //       location: "寧平同文一工業區",
  //       dimension: "23996.5",
  //       price: "45000000000",
  //       duty: "工程顧問、工程監造",
  //       images: [],
  //     },
  //   ],
  // },
])

//轮播图

import { useSwiper } from "#imports";
// Create 10 slides
const containerRef = ref(null);
// const slides = ref(Array.from({ length: 10 }));

const swiperBasicRef = ref(null);
const swiperCreativeRef = ref(null);
const swiper1 = useSwiper(swiperBasicRef);
useSwiper(swiperCreativeRef, {
  effect: "creative",
  // autoplay: {
  //   delay: 8000,
  //   disableOnInteraction: true,
  // },
  creativeEffect: {
    prev: {
      translate: ["-125%", 0, -800],
      rotate: [0, 0, -90],
    },
    next: {
      translate: ["125%", 0, -800],
      rotate: [0, 0, 90],
    },
  },
});

const slides = ref(
  Array.from({ length: 10 }, (_, idx) => {
    const r = Math.floor(Math.random() * 256);
    const g = Math.floor(Math.random() * 256);
    const b = Math.floor(Math.random() * 256);

    const contrast =
      r * 0.299 + g * 0.587 + b * 0.114 > 186 ? "black" : "white";

    return {
      id: idx + 1,
      bg: `rgb(${r}, ${g}, ${b})`,
      color: contrast,
    };
  })
);
</script>

<template>
  <div>
    <div class="swiper-wrapper">
      <div class="swiper-wrapper__inner">
        <ClientOnly>
          <swiper-container
            class="swiper-basic"
            :loop="true"
            :pagination="{
              clickable: true,
            }"
          >
            <swiper-slide
              v-for="slide in slides"
              :key="`slide-basic-${slide.id}`"
              class="swiper-slide"
              :style="`background-color: ${slide.bg}; color: ${slide.color};`"
            >
              {{ slide.id }}
            </swiper-slide>
          </swiper-container>
        </ClientOnly>
      </div>
    </div>
    <!-- 工程实绩横幅 -->
    <section class="bg-gray-100 py-16">
      <div class="container mx-auto px-4">
        <h1 class="text-4xl font-bold mb-4 text-gray-800">
          {{ $t("nav.projects") }}
        </h1>
        <p class="text-xl text-gray-600">我們成功完成的工程實績案例</p>
      </div>
    </section>
    <!-- 主要内容区域 - 左右布局 -->
    <section class="py-8">
      <div class="container mx-auto px-4">
        <div class="flex flex-col lg:flex-row md:gap-8">
          <!-- 左侧固定导航菜单 -->
          <aside class="lg:w-1/4 lg:sticky lg:top-28 lg:self-start">
            <div class="bg-white rounded-lg shadow-md p-6">
              <!-- <h3 class="text-lg font-bold mb-6 text-gray-800">導航菜單</h3> -->
              <nav class="space-y-2">
                <button
                  v-for="item in navigationItems"
                  :key="item.id"
                  :class="[
                    'flex items-center px-3 py-2 w-full text-left rounded-lg transition-colors',
                    activeSection === item.id
                      ? 'bg-red-50 text-red-600 font-medium'
                      : 'text-gray-700 hover:bg-red-50 hover:text-red-600',
                  ]"
                  @click="scrollToSection(item.id)"
                >
                  <span class="font-medium">{{ item.title }}</span>
                </button>
              </nav>
            </div>
          </aside>

          <!-- 右侧内容区域 -->
          <main class="lg:w-3/4">
            <div class="space-y-16">
              <section
                v-for="(item,index) in navigationItems"
                :key="item.id"
                :id="item.id"
                class="scroll-mt-8"
              >
                <div class="bg-white rounded-lg shadow-md md:p-8">
                  <!-- 年份标题 -->
                  <h2
                    class="text-3xl font-bold mb-8 text-gray-800 text-center border-b border-gray-200 pb-4"
                  >
                    {{ item.title }}
                  </h2>

                  <!-- 项目列表 -->
                  <div v-if="item.children" class="space-y-6">
                    <div
                      v-for="(project, projectIndex) in item.children"
                      :key="`${item.id}-${projectIndex}`"
                      class="bg-gray-50 rounded-lg py-6 md:px-6 hover:shadow-md transition-shadow"
                    >
                      <div class="flex flex-col lg:flex-row gap-6">
                        <!-- 左侧图片区域 -->
                        <div class="lg:w-1/3">
                          <div
                            v-if="project.images && project.images.length > 0"
                            class="relative rounded-lg overflow-hidden max-h-96 group cursor-pointer"
                            @mouseenter="startAutoplay(project,index,projectIndex)"
                          >
                            <!-- 桌面端：默认显示第一张图片 -->
                            <div class="hidden lg:block">
                              <div
                                class="w-full h-full transition-transform duration-300"
                              >
                                <img
                                  :src="project.images[0]"
                                  :alt="`${project.companyName} 项目图片`"
                                  class="w-full h-full object-cover"
                                />
                              </div>

                              <!-- 悬停时的轮播图弹窗 -->
                              <div
                                v-if="project.isHovered"
                                class="fixed inset-0 z-50 flex items-center justify-center transition-opacity duration-300"
                              >
                                <!-- 灰色遮罩层 -->
                                <div 
                                  class="absolute inset-0 bg-gray-900 opacity-90"
                                  @mouseenter="stopAutoplay(project,index,projectIndex)"
                                ></div>
                                
                                <!-- 轮播图容器 -->
                                <div class="relative z-10 p-4 max-w-[60vw] transform scale-100 transition-transform duration-300">          
                                  <ClientOnly>
                                    <swiper-container
                                      :ref="`swiper-${project.companyName}-${projectIndex}`"
                                      class="w-full h-full rounded-lg overflow-hidden shadow-2xl"
                                      :loop="true"
                                      :autoplay="{
                                        delay: 1000,
                                        disableOnInteraction: false,
                                      }"
                                      :pagination="{
                                        clickable: true,
                                      }"
                                    >
                                      <swiper-slide
                                        v-for="(
                                          image, imageIndex
                                        ) in project.images"
                                        :key="`slide-${project.companyName}-${imageIndex}`"
                                        class="w-full h-full"
                                      >
                                        <img
                                          :src="image"
                                          :alt="`${
                                            project.companyName
                                          } 项目图片 ${imageIndex + 1}`"
                                          class="w-full h-full object-contain"
                                        />
                                      </swiper-slide>
                                    </swiper-container>
                                  </ClientOnly>
                                </div>
                              </div>
                            </div>

                            <!-- 移动端：直接显示轮播图 -->
                            <div class="block lg:hidden w-full h-full">
                              <ClientOnly>
                                <swiper-container
                                  :ref="`swiper-mobile-${project.companyName}-${projectIndex}`"
                                  class="w-full h-full"
                                  :loop="true"
                                  :autoplay="false&&{
                                    // delay: 3000,
                                    // disableOnInteraction: false,
                                  }"
                                  :pagination="{
                                    clickable: true,
                                  }"
                                >
                                  <swiper-slide
                                    v-for="(
                                      image, imageIndex
                                    ) in project.images"
                                    :key="`slide-mobile-${project.companyName}-${imageIndex}`"
                                    class="w-full h-full"
                                  >
                                    <img
                                      :src="image"
                                      :alt="`${project.companyName} 项目图片 ${
                                        imageIndex + 1
                                      }`"
                                      class="w-full h-full object-cover"
                                    />
                                  </swiper-slide>
                                </swiper-container>
                              </ClientOnly>
                            </div>
                          </div>

                          <!-- 没有图片时显示占位符 -->
                          <div
                            v-else
                            class="bg-gray-200 rounded-lg overflow-hidden h-48 flex items-center justify-center"
                          >
                            <div class="text-gray-500 text-center">
                              <div class="text-4xl mb-2">🏭</div>
                              <div class="text-sm">暂无项目图片</div>
                            </div>
                          </div>
                        </div>

                        <!-- 右侧信息区域 -->
                        <div class="lg:w-2/3">
                          <div class="space-y-3 px-2 sm:px-0">
                            <div class="flex items-start">
                              <span
                                class="font-medium text-gray-700 w-16 flex-shrink-0"
                                >業主:</span
                              >
                              <span class="text-gray-800">{{
                                project.companyName
                              }}</span>
                            </div>
                            <div class="flex items-start">
                              <span
                                class="font-medium text-gray-700 w-16 flex-shrink-0"
                                >地點:</span
                              >
                              <span class="text-gray-800">{{
                                project.location
                              }}</span>
                            </div>
                            <div class="flex items-start">
                              <span
                                class="font-medium text-gray-700 w-16 flex-shrink-0"
                                >面積:</span
                              >
                              <span class="text-gray-800"
                                >{{ formatNumber(project.dimension) }}m²</span
                              >
                            </div>
                            <div class="flex items-start">
                              <span
                                class="font-medium text-gray-700 w-16 flex-shrink-0"
                                >造價:</span
                              >
                              <span class="text-gray-800"
                                >{{ formatPrice(project.price) }}億</span
                              >
                            </div>
                            <div class="flex items-start">
                              <span
                                class="font-medium text-gray-700 w-16 flex-shrink-0"
                                >服務:</span
                              >
                              <span class="text-gray-800">{{
                                project.duty
                              }}</span>
                            </div>
                          </div>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              </section>
            </div>
          </main>
        </div>
      </div>
    </section>
  </div>
</template>
<style scoped>
</style>
