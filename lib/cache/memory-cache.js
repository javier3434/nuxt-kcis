/**
 * 内存缓存实现
 */
const cache = new Map()

/**
 * 从缓存获取数据
 * @param {string} key 
 * @returns 
 */
export async function getDataFromCache(key) {
  const item = cache.get(key)
  if (!item) return null
  
  // 检查是否过期
  if (item.expiry && Date.now() > item.expiry) {
    cache.delete(key)
    return null
  }
  
  return item.data
}

/**
 * 设置缓存数据
 * @param {string} key 
 * @param {*} data 
 * @param {number} ttl 过期时间(秒)
 */
export async function setDataToCache(key, data, ttl = 1800) {
  const expiry = ttl > 0 ? Date.now() + (ttl * 1000) : null
  cache.set(key, { data, expiry })
}

/**
 * 清理过期缓存
 */
function cleanExpiredCache() {
  const now = Date.now()
  for (const [key, item] of cache.entries()) {
    if (item.expiry && now > item.expiry) {
      cache.delete(key)
    }
  }
}

// 每5分钟清理一次过期缓存
setInterval(cleanExpiredCache, 5 * 60 * 1000)
