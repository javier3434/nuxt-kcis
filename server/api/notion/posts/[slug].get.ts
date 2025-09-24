import { getGlobalData } from '~/lib/notion/getSiteData.js'
import { getPage } from '~/lib/notion/getPostBlocks.js'
import BLOG from '~/blog.config.js'

export default defineEventHandler(async (event) => {
  try {
    const slug = getRouterParam(event, 'slug')
    
    if (!slug) {
      throw createError({
        statusCode: 400,
        statusMessage: 'Slug is required'
      })
    }

    console.log('获取文章详情:', slug)

    // 获取所有数据以找到对应的文章
    const siteData = await getGlobalData({
      pageId: BLOG.NOTION_PAGE_ID,
      from: 'post-detail-api'
    })

    // 查找对应的文章
    const post = siteData.allPages?.find(p => p.slug === slug)
    
    if (!post) {
      throw createError({
        statusCode: 404,
        statusMessage: 'Post not found'
      })
    }

    // 获取文章内容
    const pageContent = await getPage(post.id, 'post-detail-api')

    return {
      success: true,
      data: {
        post,
        content: pageContent
      }
    }
  } catch (error) {
    console.error('获取文章详情失败:', error)
    
    if (error.statusCode) {
      throw error
    }
    
    throw createError({
      statusCode: 500,
      statusMessage: error.message || 'Internal Server Error'
    })
  }
})
