/**
 * Notion缓存插件 - 为服务端提供缓存支持
 * 
 * 这个插件实现了服务端缓存，避免重复请求Notion API
 */
import { getDataFromCache, setDataToCache } from '../../lib/cache/memory-cache'
import { defineNitroPlugin } from 'nitropack/runtime/plugin'

export default defineNitroPlugin((nitroApp) => {
  // 添加请求缓存钩子
  nitroApp.hooks.hook('request', async (event) => {
    // 只对API路由启用缓存
    if (!event.path.startsWith('/api/notion/')) {
      return
    }

    // 创建缓存键 - 基于请求路径和查询参数
    const cacheKey = `ssr_${event.path}_${JSON.stringify(getQuery(event))}`

    // 尝试从缓存获取
    try {
      const cachedData = await getDataFromCache(cacheKey)
      if (cachedData) {
        console.log(`[SSR Cache] 命中: ${cacheKey}`)
        // 直接返回缓存数据
        return cachedData
      }
    } catch (error) {
      console.error('[SSR Cache] 读取缓存失败:', error)
    }
  })

  // 添加响应缓存钩子
  nitroApp.hooks.hook('afterResponse', async (event, response) => {
    // 只对API路由启用缓存
    if (!event.path.startsWith('/api/notion/')) {
      return
    }

    // 创建缓存键
    const cacheKey = `ssr_${event.path}_${JSON.stringify(getQuery(event))}`

    try {
      // 缓存响应数据，默认缓存10分钟
      await setDataToCache(cacheKey, response, 600)
      console.log(`[SSR Cache] 缓存: ${cacheKey}`)
    } catch (error) {
      console.error('[SSR Cache] 写入缓存失败:', error)
    }
  })

  console.log('Notion SSR缓存插件已启用')
})
