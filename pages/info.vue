<script setup>
import { onMounted } from 'vue'
import ImageWithFallback from '~/components/ui/ImageWithFallback.vue'

definePageMeta({
  layout: 'default',
})
useHead({
  title: useI18n().t('nav.services')
})

// 用于追踪当前活动菜单项
const activeSection = ref('company-news');

// 处理导航点击事件
const scrollToSection = (sectionId) => {
  const element = document.getElementById(sectionId);
  if (element) {
    element.scrollIntoView({ behavior: 'smooth' });
    activeSection.value = sectionId;
  }
};

// 监听滚动事件以更新活动菜单项
const setupScrollSpy = () => {
  if (process.client) {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach(entry => {
          if (entry.isIntersecting) {
            activeSection.value = entry.target.id;
          }
        });
      },
      { threshold: 0.5 } // 当元素有50%进入视口时触发
    );

    // 监听所有内容区域
    const sections = document.querySelectorAll('section[id]');
    sections.forEach(section => {
      observer.observe(section);
    });
  }
};

// 处理文章点击事件
const navigateToArticle = (articleId) => {
  // 这里可以导航到文章详情页面
  // 例如: navigateTo(`/articles/${articleId}`)
  console.log('Navigate to article:', articleId);
  // 临时实现：可以在这里添加实际的导航逻辑
  navigateTo(`/articles/${articleId}`);
};

// 在组件挂载后设置滚动监听
onMounted(() => {
  setupScrollSpy();
});

// 导航菜单数据
const navigationItems = [
  {
    id: "company-news",
    title: "公司動態",
    icon: "i-heroicons-building-office",
    children: [
      { title: "KCIS 正式取得越南施工監理顧問執照", time: "2025-08-25", id: "news-1"},
      { title: "榮獲 2025 年越南工程顧問協會推薦廠商", time: "2025-08-24", id: "news-2"},
      { title: "我們參與越南胡志明建築論壇並發表主題演講", time: "2025-08-23", id: "news-3"},
    ]
  },
  {
    id: "policy-regulations",
    title: "政策與法規動態",
    icon: "i-heroicons-scale",
    children: [
      { title: "越南 2025 建築法修訂通過：5 大重點變革", time: "2025-08-22", id: "policy-1" },
      { title: "施工許可縮短流程！新政策預計年底生效", time: "2025-08-21", id: "policy-2" },
      { title: "越南稅務與投資優惠條件更新（2025）", time: "2025-08-20", id: "policy-3" },
    ]
  },
  {
    id: "engineering-insights",
    title: "工程觀點與實務分享",
    icon: "i-heroicons-light-bulb",
    children: [
      { title: "台商業主常見三大施工合約誤區與避險建議", time: "2025-08-19", id: "insight-1" },
      { title: "你是否忽略了預算中的「地下水處理成本」？", time: "2025-08-18", id: "insight-2" },
      { title: "在越南設廠，該自建還是找總包？3 分鐘決策建議", time: "2025-08-17", id: "insight-3" },
    ]
  },
];

// 服务项目数据
const services = [
  {
    id: 1,
    icon: 'heroicons:code-bracket',
    title: '技術諮詢服務',
    description: '提供專業的技術諮詢服務，針對各類技術問題提供解決方案和專業建議。我們的專家團隊擁有豐富的行業經驗，能夠協助客戶解決各種技術挑戰。'
  },
  {
    id: 2,
    icon: 'heroicons:rectangle-stack',
    title: '項目管理服務',
    description: '提供全面的項目管理服務，從項目規劃、執行到監控和交付，確保項目按時、按質、按預算完成。我們採用先進的項目管理方法和工具，確保項目成功實施。'
  },
  {
    id: 3,
    icon: 'heroicons:chart-bar',
    title: '數據分析服務',
    description: '利用先進的數據分析技術，幫助客戶從海量數據中提取有價值的信息，支持決策制定。我們的分析師團隊具備專業的數據處理和分析能力，為客戶提供深入的數據洞察。'
  },
  {
    id: 4,
    icon: 'heroicons:light-bulb',
    title: '創新解決方案',
    description: '開發創新的解決方案，幫助客戶應對業務挑戰，提升競爭力。我們注重將前沿技術與實際業務需求相結合，為客戶提供具有創新性和實用性的解決方案。'
  },
  {
    id: 5,
    icon: 'heroicons:wrench-screwdriver',
    title: '系統優化服務',
    description: '為客戶現有系統提供優化服務，提升系統性能和效率。我們的技術團隊具備豐富的系統優化經驗，能夠識別系統瓶頸並實施有效的優化措施。'
  },
  {
    id: 6,
    icon: 'heroicons:academic-cap',
    title: '培訓與教育',
    description: '提供專業的培訓和教育服務，幫助客戶團隊掌握必要的知識和技能。我們的培訓課程由行業專家設計和授課，內容豐富且實用性強。'
  }
]

// 服务流程
const processes = [
  {
    step: 1,
    title: '需求分析',
    description: '深入了解客戶需求，分析業務流程和挑戰點'
  },
  {
    step: 2,
    title: '方案制定',
    description: '根據需求分析結果，制定專業的解決方案'
  },
  {
    step: 3,
    title: '方案實施',
    description: '按計劃執行解決方案，確保質量和進度'
  },
  {
    step: 4,
    title: '評估優化',
    description: '評估實施效果，進行必要的調整和優化'
  }
]
</script>

<template>
  <div>
    <!-- 资讯中心横幅 -->
    <section class="bg-gray-100 py-16">
      <div class="container mx-auto px-4">
        <h1 class="text-4xl font-bold mb-4 text-gray-800">{{ $t('nav.info') }}</h1>
        <p class="text-xl text-gray-600">了解KCIS的最新动态和行业资讯</p>
      </div>
    </section>

    <!-- 主要内容区域 - 左右布局 -->
    <section class="py-8">
      <div class="container mx-auto px-4">
        <div class="flex flex-col lg:flex-row gap-8">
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
                      : 'text-gray-700 hover:bg-red-50 hover:text-red-600'
                  ]"
                  @click="scrollToSection(item.id)"
                >
                  <UIcon
                    :name="item.icon"
                    :class="[
                      'w-5 h-5 mr-2',
                      activeSection === item.id ? 'text-red-600' : 'text-gray-600'
                    ]"
                  />
                  <span class="font-medium">{{ item.title }}</span>
                </button>
              </nav>
            </div>
          </aside>

          <!-- 右侧内容区域 -->
          <main class="lg:w-3/4">
            <div class="space-y-16">
              <!-- 使用v-for循环生成每个服务类别的内容 -->
              <section 
                v-for="item in navigationItems" 
                :key="item.id"
                :id="item.id" 
                class="scroll-mt-8"
              >
                <div class="bg-white rounded-lg shadow-md p-8">
                  <h2 class="text-3xl font-bold mb-8 text-gray-800 flex items-center">
                    <UIcon
                      :name="item.icon"
                      class="w-8 h-8 mr-3 text-red-600"
                    />
                    {{ item.title }}
                  </h2>

                  <div v-if="item.children" class="mt-8 space-y-4">
                    <article 
                      v-for="(article, articleIndex) in item.children" 
                      :key="`${item.id}-${articleIndex}`"
                      class="bg-gray-50 p-6 rounded-lg hover:bg-gray-100 transition-colors cursor-pointer border border-gray-200"
                      @click="navigateToArticle(article.id)"
                    >
                      <div class="flex justify-between items-start">
                        <h3 class="font-semibold text-gray-800 text-lg mb-2 flex-1 hover:text-red-600 transition-colors">
                          {{ article.title }}
                        </h3>
                        <time class="text-sm text-gray-500 ml-4 whitespace-nowrap">
                          {{ article.time }}
                        </time>
                      </div>
                      <div class="flex items-center text-red-600 text-sm font-medium">
                        <span>閱讀更多</span>
                        <UIcon name="i-heroicons-arrow-right" class="w-4 h-4 ml-1" />
                      </div>
                    </article>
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
