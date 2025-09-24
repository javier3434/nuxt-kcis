import { getGlobalData } from '~/lib/notion/getSiteData.js'
import BLOG from '~/blog.config.js'

export default defineEventHandler(async (event) => {
  try {
    console.log('获取标签列表')

    // 获取所有数据
    const siteData = await getGlobalData({
      pageId: BLOG.NOTION_PAGE_ID,
      from: 'tags-api'
    })

    const tags = siteData.tagOptions || []

    return {
      success: true,
      data: tags
    }
  } catch (error) {
    console.error('获取标签列表失败:', error)
    return {
      success: false,
      error: error.message,
      data: []
    }
  }
})
