<script setup>
const route = useRoute()
const { locale } = useI18n()

definePageMeta({
  layout: 'default',
})

// 文章数据（实际项目中可以从API获取）
const articlesData = {
  'news-1': {
    title: 'KCIS 正式取得越南施工監理顧問執照',
    date: '2025-08-25',
    category: '公司動態',
    content: `
      <p class="mb-6">我们很高兴地宣布，KCIS 已正式获得越南施工监理顾问执照，这标志着我们在越南市场的重要里程碑。</p>
      
      <h3 class="text-xl font-bold mb-4">执照意义</h3>
      <p class="mb-6">此执照的获得意味着 KCIS 现在可以在越南境内合法提供专业的施工监理服务，为台商和其他投资者提供更全面的工程咨询服务。</p>
      
      <h3 class="text-xl font-bold mb-4">服务范围</h3>
      <ul class="list-disc list-inside mb-6 space-y-2">
        <li>工业厂房施工监理</li>
        <li>商业建筑项目监督</li>
        <li>住宅开发质量控制</li>
        <li>基础设施建设监理</li>
      </ul>
      
      <p class="mb-6">我们将继续致力于为客户提供高质量的工程咨询服务，确保每个项目都能按照最高标准完成。</p>
    `,
    author: 'KCIS 团队',
    tags: ['执照', '越南', '施工监理', '里程碑']
  },
  'news-2': {
    title: '榮獲 2025 年越南工程顧問協會推薦廠商',
    date: '2025-08-24',
    category: '公司動態',
    content: `
      <p class="mb-6">KCIS 荣幸地获得 2025 年越南工程顾问协会推荐厂商认证，这是对我们专业能力和服务质量的重要认可。</p>
      
      <h3 class="text-xl font-bold mb-4">认证背景</h3>
      <p class="mb-6">越南工程顾问协会是越南最权威的工程咨询行业组织，其推荐厂商认证需要经过严格的评估程序。</p>
      
      <h3 class="text-xl font-bold mb-4">评估标准</h3>
      <ul class="list-disc list-inside mb-6 space-y-2">
        <li>技术专业能力</li>
        <li>项目执行经验</li>
        <li>客户满意度</li>
        <li>行业声誉</li>
      </ul>
    `,
    author: 'KCIS 团队',
    tags: ['认证', '协会', '推荐厂商']
  },
  'news-3': {
    title: '我們參與越南胡志明建築論壇並發表主題演講',
    date: '2025-08-23',
    category: '公司動態',
    content: `
      <p class="mb-6">KCIS 代表团参与了在胡志明市举办的建筑论坛，并就"台商在越南的建筑投资策略"发表了主题演讲。</p>
      
      <h3 class="text-xl font-bold mb-4">论坛主题</h3>
      <p class="mb-6">本次论坛聚焦于越南建筑行业的发展趋势和投资机会，吸引了来自各国的建筑专家和投资者。</p>
      
      <h3 class="text-xl font-bold mb-4">演讲要点</h3>
      <ul class="list-disc list-inside mb-6 space-y-2">
        <li>越南建筑市场分析</li>
        <li>台商投资经验分享</li>
        <li>法规合规要点</li>
        <li>风险管控策略</li>
      </ul>
    `,
    author: 'KCIS 团队',
    tags: ['论坛', '演讲', '胡志明市']
  },
  'policy-1': {
    title: '越南 2025 建築法修訂通過：5 大重點變革',
    date: '2025-08-22',
    category: '政策與法規動態',
    content: `
      <p class="mb-6">越南国会正式通过了 2025 年建筑法修订案，该修订案将对建筑行业产生重大影响。</p>
      
      <h3 class="text-xl font-bold mb-4">五大重点变革</h3>
      <div class="space-y-4 mb-6">
        <div class="bg-gray-50 p-4 rounded-lg">
          <h4 class="font-bold mb-2">1. 简化审批流程</h4>
          <p>建筑许可审批时间缩短至 30 个工作日</p>
        </div>
        <div class="bg-gray-50 p-4 rounded-lg">
          <h4 class="font-bold mb-2">2. 提高环保标准</h4>
          <p>新增绿色建筑认证要求</p>
        </div>
        <div class="bg-gray-50 p-4 rounded-lg">
          <h4 class="font-bold mb-2">3. 强化质量监管</h4>
          <p>增设第三方质量检测机制</p>
        </div>
        <div class="bg-gray-50 p-4 rounded-lg">
          <h4 class="font-bold mb-2">4. 数字化管理</h4>
          <p>推行电子化申请和审批系统</p>
        </div>
        <div class="bg-gray-50 p-4 rounded-lg">
          <h4 class="font-bold mb-2">5. 外资政策调整</h4>
          <p>放宽外资在建筑领域的投资限制</p>
        </div>
      </div>
    `,
    author: 'KCIS 法规部',
    tags: ['建筑法', '修订', '政策变革']
  },
  'policy-2': {
    title: '施工許可縮短流程！新政策預計年底生效',
    date: '2025-08-21',
    category: '政策與法規動態',
    content: `
      <p class="mb-6">越南建设部宣布新的施工许可简化流程，预计将在年底正式生效，大幅缩短审批时间。</p>
      
      <h3 class="text-xl font-bold mb-4">主要改进</h3>
      <ul class="list-disc list-inside mb-6 space-y-2">
        <li>审批时间从 45 天缩短至 30 天</li>
        <li>减少所需文件数量</li>
        <li>实施一站式服务</li>
        <li>引入在线申请系统</li>
      </ul>
      
      <h3 class="text-xl font-bold mb-4">对投资者的影响</h3>
      <p class="mb-6">这一政策变化将显著提高项目启动效率，降低时间成本，对外国投资者特别有利。</p>
    `,
    author: 'KCIS 政策分析师',
    tags: ['施工许可', '流程优化', '政策']
  },
  'policy-3': {
    title: '越南稅務與投資優惠條件更新（2025）',
    date: '2025-08-20',
    category: '政策與法規動態',
    content: `
      <p class="mb-6">越南政府发布了 2025 年最新的税务和投资优惠政策，为外国投资者提供更多便利。</p>
      
      <h3 class="text-xl font-bold mb-4">税务优惠</h3>
      <ul class="list-disc list-inside mb-6 space-y-2">
        <li>制造业企业所得税率降至 15%</li>
        <li>高科技项目享受 10% 优惠税率</li>
        <li>出口导向企业额外减免</li>
      </ul>
      
      <h3 class="text-xl font-bold mb-4">投资激励</h3>
      <ul class="list-disc list-inside mb-6 space-y-2">
        <li>土地租赁费用减免</li>
        <li>进口设备关税优惠</li>
        <li>员工培训补贴</li>
      </ul>
    `,
    author: 'KCIS 税务顾问',
    tags: ['税务', '投资优惠', '政策更新']
  },
  'insight-1': {
    title: '台商業主常見三大施工合約誤區與避險建議',
    date: '2025-08-19',
    category: '工程觀點與實務分享',
    content: `
      <p class="mb-6">基于多年的实务经验，我们总结了台商在越南签署施工合约时最常遇到的三大误区。</p>
      
      <h3 class="text-xl font-bold mb-4">误区一：忽视当地法规差异</h3>
      <p class="mb-4">许多台商习惯用台湾的合约模式，但越南的法律环境有其特殊性。</p>
      <div class="bg-red-50 p-4 rounded-lg mb-6">
        <h4 class="font-bold text-red-800 mb-2">避险建议</h4>
        <p class="text-red-700">务必聘请熟悉越南法律的专业律师审核合约条款</p>
      </div>
      
      <h3 class="text-xl font-bold mb-4">误区二：付款条件设定不当</h3>
      <p class="mb-4">过于宽松的付款条件可能导致现金流风险。</p>
      <div class="bg-red-50 p-4 rounded-lg mb-6">
        <h4 class="font-bold text-red-800 mb-2">避险建议</h4>
        <p class="text-red-700">建立阶段性付款机制，与工程进度紧密挂钩</p>
      </div>
      
      <h3 class="text-xl font-bold mb-4">误区三：质量标准模糊不清</h3>
      <p class="mb-4">质量标准的模糊表述容易引发后续争议。</p>
      <div class="bg-red-50 p-4 rounded-lg mb-6">
        <h4 class="font-bold text-red-800 mb-2">避险建议</h4>
        <p class="text-red-700">明确技术规范，建立详细的验收标准</p>
      </div>
    `,
    author: 'KCIS 项目经理',
    tags: ['合约', '风险管理', '台商']
  },
  'insight-2': {
    title: '你是否忽略了預算中的「地下水處理成本」？',
    date: '2025-08-18',
    category: '工程觀點與實務分享',
    content: `
      <p class="mb-6">在越南的建设项目中，地下水处理往往是被忽视但却至关重要的成本项目。</p>
      
      <h3 class="text-xl font-bold mb-4">为什么容易被忽视？</h3>
      <ul class="list-disc list-inside mb-6 space-y-2">
        <li>初期地质勘探不够深入</li>
        <li>对当地水文条件了解不足</li>
        <li>预算编制时经验不足</li>
      </ul>
      
      <h3 class="text-xl font-bold mb-4">实际成本影响</h3>
      <p class="mb-6">根据我们的项目经验，地下水处理成本可能占到总工程造价的 5-15%，在某些特殊地质条件下甚至更高。</p>
      
      <h3 class="text-xl font-bold mb-4">预防措施</h3>
      <div class="bg-blue-50 p-4 rounded-lg mb-6">
        <ul class="list-disc list-inside space-y-2">
          <li>进行充分的地质勘探</li>
          <li>咨询当地工程专家</li>
          <li>预留 10-20% 的应急预算</li>
          <li>选择有经验的施工团队</li>
        </ul>
      </div>
    `,
    author: 'KCIS 技术总监',
    tags: ['预算', '地下水', '成本控制']
  },
  'insight-3': {
    title: '在越南設廠，該自建還是找總包？3 分鐘決策建議',
    date: '2025-08-17',
    category: '工程觀點與實務分享',
    content: `
      <p class="mb-6">这是每个准备在越南设厂的台商都会面临的重要决策。让我们用 3 分钟时间帮你理清思路。</p>
      
      <h3 class="text-xl font-bold mb-4">自建模式</h3>
      <div class="bg-green-50 p-4 rounded-lg mb-4">
        <h4 class="font-bold text-green-800 mb-2">优势</h4>
        <ul class="list-disc list-inside text-green-700 space-y-1">
          <li>成本控制更精确</li>
          <li>质量把控更严格</li>
          <li>进度安排更灵活</li>
        </ul>
      </div>
      <div class="bg-red-50 p-4 rounded-lg mb-6">
        <h4 class="font-bold text-red-800 mb-2">劣势</h4>
        <ul class="list-disc list-inside text-red-700 space-y-1">
          <li>需要专业团队</li>
          <li>管理复杂度高</li>
          <li>风险承担更大</li>
        </ul>
      </div>
      
      <h3 class="text-xl font-bold mb-4">总包模式</h3>
      <div class="bg-green-50 p-4 rounded-lg mb-4">
        <h4 class="font-bold text-green-800 mb-2">优势</h4>
        <ul class="list-disc list-inside text-green-700 space-y-1">
          <li>省心省力</li>
          <li>责任明确</li>
          <li>专业度高</li>
        </ul>
      </div>
      <div class="bg-red-50 p-4 rounded-lg mb-6">
        <h4 class="font-bold text-red-800 mb-2">劣势</h4>
        <ul class="list-disc list-inside text-red-700 space-y-1">
          <li>成本可能较高</li>
          <li>控制力相对较弱</li>
          <li>沟通成本增加</li>
        </ul>
      </div>
      
      <h3 class="text-xl font-bold mb-4">决策建议</h3>
      <div class="bg-yellow-50 p-4 rounded-lg">
        <p class="font-bold mb-2">选择自建如果你：</p>
        <ul class="list-disc list-inside mb-4 space-y-1">
          <li>有经验丰富的工程团队</li>
          <li>项目规模较大（>500万美元）</li>
          <li>对成本控制要求极高</li>
        </ul>
        <p class="font-bold mb-2">选择总包如果你：</p>
        <ul class="list-disc list-inside space-y-1">
          <li>首次在越南投资</li>
          <li>希望快速启动项目</li>
          <li>缺乏本地工程经验</li>
        </ul>
      </div>
    `,
    author: 'KCIS 咨询顾问',
    tags: ['设厂', '决策', '总包', '自建']
  }
}

// 获取当前文章数据
const articleId = route.params.id
const article = articlesData[articleId]

// 如果文章不存在，跳转到 404 或文章列表
if (!article) {
  throw createError({
    statusCode: 404,
    statusMessage: '文章不存在'
  })
}

// 设置页面标题
useHead({
  title: article.title,
  meta: [
    { name: 'description', content: article.title }
  ]
})

// 返回上一页
const goBack = () => {
  navigateTo('/info')
}

// 相关文章（简单实现，实际可以根据标签或分类推荐）
const relatedArticles = computed(() => {
  return Object.entries(articlesData)
    .filter(([id, data]) => id !== articleId && data.category === article.category)
    .slice(0, 3)
    .map(([id, data]) => ({ id, ...data }))
})
</script>

<template>
  <div class="min-h-screen bg-gray-50">
    <!-- 面包屑导航 -->
    <!-- <section class="bg-white border-b">
      <div class="container mx-auto px-4 py-4">
        <nav class="flex items-center space-x-2 text-sm text-gray-600">
          <NuxtLink to="/" class="hover:text-red-600 transition-colors">首页</NuxtLink>
          <span>/</span>
          <NuxtLink to="/info" class="hover:text-red-600 transition-colors">资讯中心</NuxtLink>
          <span>/</span>
          <span class="text-gray-800">{{ article.category }}</span>
        </nav>
      </div>
    </section> -->

    <!-- 文章内容 -->
    <section class="py-8">
      <div class="container mx-auto px-4">
        <div class="max-w-4xl mx-auto">
          <!-- 返回按钮 -->
          <button 
            @click="goBack"
            class="flex items-center text-gray-600 hover:text-red-600 transition-colors mb-6"
          >
            <UIcon name="i-heroicons-arrow-left" class="w-5 h-5 mr-2" />
            返回资讯列表
          </button>

          <!-- 文章头部 -->
          <article class="bg-white rounded-lg shadow-md overflow-hidden">
            <div class="p-8">
              <!-- 分类标签 -->
              <!-- <div class="mb-4">
                <span class="inline-block bg-red-100 text-red-600 px-3 py-1 rounded-full text-sm font-medium">
                  {{ article.category }}
                </span>
              </div> -->

              <!-- 文章标题 -->
              <h1 class="text-3xl md:text-4xl font-bold text-gray-800 mb-6 leading-tight">
                {{ article.title }}
              </h1>

              <!-- 文章元信息 -->
              <div class="flex flex-wrap items-center text-gray-600 text-sm mb-8 pb-6 border-b border-gray-200">
                <div class="flex items-center mr-6 mb-2">
                  <UIcon name="i-heroicons-calendar" class="w-4 h-4 mr-2" />
                  <time>{{ article.date }}</time>
                </div>
                <!-- <div class="flex items-center mr-6 mb-2">
                  <UIcon name="i-heroicons-user" class="w-4 h-4 mr-2" />
                  <span>{{ article.author }}</span>
                </div>
                <div class="flex items-center mb-2">
                  <UIcon name="i-heroicons-eye" class="w-4 h-4 mr-2" />
                  <span>{{ Math.floor(Math.random() * 1000) + 100 }} 次浏览</span>
                </div> -->
              </div>

              <!-- 文章内容 -->
               <div>To do: Content</div>
              <!-- <div class="prose prose-lg max-w-none" v-html="article.content"></div> -->

              <!-- 标签 -->
              <!-- <div class="mt-8 pt-6 border-t border-gray-200" v-if="article.tags.length > 0">
                <h3 class="text-sm font-medium text-gray-700 mb-3">标签：</h3>
                <div class="flex flex-wrap gap-2">
                  <span 
                    v-for="tag in article.tags" 
                    :key="tag"
                    class="inline-block bg-gray-100 text-gray-700 px-3 py-1 rounded-full text-sm hover:bg-gray-200 transition-colors"
                  >
                    #{{ tag }}
                  </span>
                </div>
              </div> -->
            </div>
          </article>

          <!-- 相关文章 -->
          <!-- <section v-if="relatedArticles.length > 0" class="mt-12">
            <h2 class="text-2xl font-bold text-gray-800 mb-6">相关文章</h2>
            <div class="grid grid-cols-1 md:grid-cols-3 gap-6">
              <article 
                v-for="related in relatedArticles" 
                :key="related.id"
                class="bg-white rounded-lg shadow-md p-6 hover:shadow-lg transition-shadow cursor-pointer"
                @click="navigateTo(`/articles/${related.id}`)"
              >
                <div class="mb-3">
                  <span class="inline-block bg-red-100 text-red-600 px-2 py-1 rounded text-xs font-medium">
                    {{ related.category }}
                  </span>
                </div>
                <h3 class="font-bold text-gray-800 mb-3 line-clamp-2 hover:text-red-600 transition-colors">
                  {{ related.title }}
                </h3>
                <div class="flex items-center text-gray-500 text-sm">
                  <UIcon name="i-heroicons-calendar" class="w-4 h-4 mr-1" />
                  <time>{{ related.date }}</time>
                </div>
              </article>
            </div>
          </section> -->
        </div>
      </div>
    </section>
  </div>
</template>

<style scoped>
.prose h3 {
  font-size: 1.25rem;
  font-weight: 700;
  margin-bottom: 1rem;
  color: #1f2937;
}

.prose h4 {
  font-size: 1.125rem;
  font-weight: 700;
  margin-bottom: 0.5rem;
  color: #1f2937;
}

.prose p {
  margin-bottom: 1rem;
  color: #374151;
  line-height: 1.625;
}

.prose ul {
  margin-bottom: 1.5rem;
}

.prose ul > li {
  margin-bottom: 0.5rem;
}

.prose li {
  color: #374151;
}

.line-clamp-2 {
  display: -webkit-box;
  -webkit-line-clamp: 2;
  -webkit-box-orient: vertical;
  overflow: hidden;
}
</style>
