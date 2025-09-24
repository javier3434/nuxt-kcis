import { getDataFromCache, setDataToCache } from './memory-cache.js'

/**
 * 缓存管理器
 */
export class CacheManager {
  constructor() {
    this.isProduction = process.env.NODE_ENV === 'production'
  }

  async get(key) {
    if (!this.isProduction) return null
    return await getDataFromCache(key)
  }

  async set(key, data, ttl = 1800) {
    if (!this.isProduction) return
    return await setDataToCache(key, data, ttl)
  }

  async del(key) {
    if (!this.isProduction) return
    // 内存缓存暂不支持删除
    return true
  }
}

export function getCacheManager() {
  return new CacheManager()
}
