<script setup>
definePageMeta({
  layout: 'default',
})

const { t } = useI18n()
const route = useRoute()

// 增強首頁SEO
useSeoMeta({
  title: t('nav.home') + ' - KCIS',
  description: 'KCIS 工程顧問 | 越南專業工程監造與顧問服務，提供廠房建設、機電監理、法規合規與專案管理',
  ogTitle: t('nav.home') + ' - KCIS',
  ogDescription: 'KCIS 工程顧問 | 越南專業工程監造與顧問服務，提供廠房建設、機電監理、法規合規與專案管理',
  ogImage: 'https://kcis.com/logo-share.jpg',
  ogUrl: `https://kcis.com${route.fullPath}`,
  twitterTitle: t('nav.home') + ' - KCIS',
  twitterDescription: 'KCIS 工程顧問 | 越南專業工程監造與顧問服務',
  twitterCard: 'summary_large_image',
  twitterImage: 'https://kcis.com/logo-share.jpg'
})

</script>

<template>
  <div>
    <!-- Hero Banner 轮播图 -->
    <section class="relative h-screen">
      <ClientOnly>
        <swiper-container
          class="w-full h-full"
          :loop="true"
          :autoplay="{
            delay: 5000,
            disableOnInteraction: false,
          }"
          :pagination="{
            clickable: true,
          }"
          :navigation="true"
        >
          <swiper-slide class="relative">
            <div class="absolute inset-0 bg-gradient-to-r from-black/50 to-transparent z-10"></div>
            <img
              src="https://images.unsplash.com/photo-1541976590-713941681591?w=1920&h=1080&fit=crop"
              alt="工程建設"
              class="w-full h-full object-cover"
            />
            <div class="absolute inset-0 z-20 flex items-center justify-center">
              <div class="text-center text-white px-4">
                <h1 class="text-5xl md:text-7xl font-bold mb-6">KCIS 工程顧問</h1>
                <p class="text-xl md:text-2xl mb-8">專業工程監造與顧問服務</p>
                <button class="bg-blue-600 hover:bg-blue-700 text-white px-8 py-3 rounded-lg text-lg transition-colors">
                  了解更多
                </button>
              </div>
            </div>
          </swiper-slide>
          
          <swiper-slide class="relative">
            <div class="absolute inset-0 bg-gradient-to-r from-black/50 to-transparent z-10"></div>
            <img
              src="https://images.unsplash.com/photo-1504307651254-35680f356dfd?w=1920&h=1080&fit=crop"
              alt="建築設計"
              class="w-full h-full object-cover"
            />
            <div class="absolute inset-0 z-20 flex items-center justify-center">
              <div class="text-center text-white px-4">
                <h1 class="text-5xl md:text-7xl font-bold mb-6">專業建築設計</h1>
                <p class="text-xl md:text-2xl mb-8">創新設計與工程完美結合</p>
                <button class="bg-blue-600 hover:bg-blue-700 text-white px-8 py-3 rounded-lg text-lg transition-colors">
                  查看項目
                </button>
              </div>
            </div>
          </swiper-slide>
          
          <swiper-slide class="relative">
            <div class="absolute inset-0 bg-gradient-to-r from-black/50 to-transparent z-10"></div>
            <img
              src="https://images.unsplash.com/photo-1581094794329-c8112a89af12?w=1920&h=1080&fit=crop"
              alt="工程監造"
              class="w-full h-full object-cover"
            />
            <div class="absolute inset-0 z-20 flex items-center justify-center">
              <div class="text-center text-white px-4">
                <h1 class="text-5xl md:text-7xl font-bold mb-6">工程監造服務</h1>
                <p class="text-xl md:text-2xl mb-8">確保每個細節都達到最高標準</p>
                <button class="bg-blue-600 hover:bg-blue-700 text-white px-8 py-3 rounded-lg text-lg transition-colors">
                  聯繫我們
                </button>
              </div>
            </div>
          </swiper-slide>
        </swiper-container>
      </ClientOnly>
    </section>

    <!-- 服務特色卡片 -->
    <section class="py-20 bg-gray-50">
      <div class="container mx-auto px-4">
        <div class="text-center mb-16">
          <h2 class="text-4xl font-bold text-gray-800 mb-4">我們的服務特色</h2>
          <p class="text-xl text-gray-600">專業、創新、可靠的工程解決方案</p>
        </div>
        
        <div class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          <!-- Keep - 堅持每一個細節 -->
          <div class="bg-white rounded-lg shadow-lg p-8 text-center hover:shadow-xl transition-shadow">
            <div class="w-24 h-24 mx-auto mb-6 bg-blue-100 rounded-full flex items-center justify-center">
              <img
                src="https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=200&h=200&fit=crop&crop=face"
                alt="專業人員"
                class="w-16 h-16 rounded-full object-cover"
              />
            </div>
            <h3 class="text-2xl font-bold text-gray-800 mb-2">Keep</h3>
            <p class="text-lg text-gray-600 mb-4">堅持每一個細節</p>
            <p class="text-gray-500">我們對每個項目都保持最高的專業標準，確保每個細節都經過精心考慮和執行。</p>
          </div>

          <!-- Confidence - 專業自信效率 -->
          <div class="bg-white rounded-lg shadow-lg p-8 text-center hover:shadow-xl transition-shadow">
            <div class="w-24 h-24 mx-auto mb-6 bg-green-100 rounded-full flex items-center justify-center">
              <img
                src="https://images.unsplash.com/photo-1521737711867-e3b97375f902?w=200&h=200&fit=crop"
                alt="握手合作"
                class="w-16 h-16 rounded-full object-cover"
              />
            </div>
            <h3 class="text-2xl font-bold text-gray-800 mb-2">Confidence</h3>
            <p class="text-lg text-gray-600 mb-4">專業自信效率</p>
            <p class="text-gray-500">憑藉豐富的經驗和專業知識，我們以自信和效率為客戶提供最優質的服務。</p>
          </div>

          <!-- Innovation - 以創新對抗錯誤 -->
          <div class="bg-white rounded-lg shadow-lg p-8 text-center hover:shadow-xl transition-shadow">
            <div class="w-24 h-24 mx-auto mb-6 bg-purple-100 rounded-full flex items-center justify-center">
              <svg class="w-12 h-12 text-purple-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M9.663 17h4.673M12 3v1m6.364 1.636l-.707.707M21 12h-1M4 12H3m3.343-5.657l-.707-.707m2.828 9.9a5 5 0 117.072 0l-.548.547A3.374 3.374 0 0014 18.469V19a2 2 0 11-4 0v-.531c0-.895-.356-1.754-.988-2.386l-.548-.547z"></path>
              </svg>
            </div>
            <h3 class="text-2xl font-bold text-gray-800 mb-2">Innovation</h3>
            <p class="text-lg text-gray-600 mb-4">以創新對抗錯誤</p>
            <p class="text-gray-500">運用最新技術和創新思維，預防和解決工程中可能出現的問題。</p>
          </div>

          <!-- Serve - 服務業主與建築 -->
          <div class="bg-white rounded-lg shadow-lg p-8 text-center hover:shadow-xl transition-shadow">
            <div class="w-24 h-24 mx-auto mb-6 bg-orange-100 rounded-full flex items-center justify-center">
              <img
                src="https://images.unsplash.com/photo-1581094794329-c8112a89af12?w=200&h=200&fit=crop"
                alt="工程團隊"
                class="w-16 h-16 rounded-full object-cover"
              />
            </div>
            <h3 class="text-2xl font-bold text-gray-800 mb-2">Serve</h3>
            <p class="text-lg text-gray-600 mb-4">服務業主與建築</p>
            <p class="text-gray-500">致力於為業主和建築項目提供全方位的專業服務，實現雙贏的合作關係。</p>
          </div>
        </div>
      </div>
    </section>
  </div>
</template>
