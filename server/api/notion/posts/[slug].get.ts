import { getGlobalData } from '~/lib/notion/getSiteData.js'
import { getPage } from '~/lib/notion/getPostBlocks.js'
import BLOG from '~/blog.config.js'

export default defineEventHandler(async (event) => {
  try {
    const slug = getRouterParam(event, 'slug')
    const query = getQuery(event)
    // 使用传入的notionId参数，如果没有则使用配置文件中的默认值
    const notionId = query.notionId as string || BLOG.NOTION_PAGE_ID
    
    if (!slug) {
      throw createError({
        statusCode: 400,
        statusMessage: 'Slug is required'
      })
    }

    console.log('获取文章详情:', slug, { notionId })

    // 获取所有数据以找到对应的文章
    const siteData = await getGlobalData({
      pageId: notionId,
      from: 'post-detail-api'
    })

    // 查找对应的文章
    const post = siteData.allPages?.find(p => p.slug === slug)
    
    // 特殊情况处理: 如果此时获取的是默认的“错误文章”也返回它
    const isDefaultErrorPost = siteData.allPages?.length === 1 && 
                              siteData.allPages[0].title?.includes('无法获取Notion数据')
    
    // 如果是默认错误文章且slug匹配则不报错
    if (!post && !isDefaultErrorPost) {
      throw createError({
        statusCode: 404,
        statusMessage: 'Post not found'
      })
    }
    
    // 如果没找到特定文章但有默认错误文章，就使用默认错误文章
    const finalPost = post || (isDefaultErrorPost ? siteData.allPages[0] : null)
    
    if (!finalPost) {
      throw createError({
        statusCode: 500,
        statusMessage: 'Failed to resolve post'
      })
    }

    // 调试输出文章ID信息
    console.log('尝试获取文章内容:', {
      postId: finalPost.id,
      title: finalPost.title,
      type: typeof finalPost.id
    })
    
    // 为防ID值是数字而不是UUID，尝试转换
    let contentId = finalPost.id
    // 如果是默认错误文章，则使用slug作为ID来获取内容
    if (isDefaultErrorPost) {
      contentId = finalPost.slug
    }
    
    // 获取文章内容
    const pageContent = await getPage(contentId, 'post-detail-api')
    
    console.log('获取文章内容结果:', pageContent ? '成功' : '失败')

    return {
      success: true,
      data: {
        post: finalPost,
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
