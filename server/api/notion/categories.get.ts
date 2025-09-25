import { getGlobalData } from '~/lib/notion/getSiteData.js'
import BLOG from '~/blog.config.js'

export default defineEventHandler(async (event) => {
  try {
    const query = getQuery(event)
    // 使用传入的notionId参数，如果没有则使用配置文件中的默认值
    const notionId = query.notionId as string || BLOG.NOTION_PAGE_ID
    
    console.log('获取分类列表', { notionId })

    // 获取所有数据
    const siteData = await getGlobalData({
      pageId: notionId,
      from: 'categories-api'
    })

    const categories = siteData.categoryOptions || []

    return {
      success: true,
      data: categories
    }
  } catch (error) {
    console.error('获取分类列表失败:', error)
    return {
      success: false,
      error: error.message,
      data: []
    }
  }
})
