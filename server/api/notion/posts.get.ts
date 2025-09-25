import { getGlobalData } from '~/lib/notion/getSiteData.js'
import BLOG from '~/blog.config.js'

export default defineEventHandler(async (event) => {
  try {
    const query = getQuery(event)
    const page = parseInt(query.page as string) || 1
    const limit = parseInt(query.limit as string) || 10
    const search = query.search as string || ''
    const category = query.category as string || ''
    const tag = query.tag as string || ''
    // 使用传入的notionId参数，如果没有则使用配置文件中的默认值
    const notionId = query.notionId as string || BLOG.NOTION_PAGE_ID

    console.log('API调用参数:', { page, limit, search, category, tag, notionId })

    // 获取所有数据
    const siteData = await getGlobalData({
      pageId: notionId,
      from: 'posts-api'
    })

    let filteredPosts = siteData.allPages || []

    // 只显示已发布的文章
    filteredPosts = filteredPosts.filter(post => 
      post.type === 'Post' && post.status === 'Published'
    )

    // 搜索过滤
    if (search) {
      const searchLower = search.toLowerCase()
      filteredPosts = filteredPosts.filter(post =>
        post.title?.toLowerCase().includes(searchLower) ||
        post.summary?.toLowerCase().includes(searchLower)
      )
    }

    // 分类过滤
    if (category) {
      filteredPosts = filteredPosts.filter(post => post.category === category)
    }

    // 标签过滤
    if (tag) {
      filteredPosts = filteredPosts.filter(post => 
        post.tags && post.tags.includes(tag)
      )
    }

    // 分页
    const total = filteredPosts.length
    const startIndex = (page - 1) * limit
    const endIndex = startIndex + limit
    const posts = filteredPosts.slice(startIndex, endIndex)
    const hasMore = endIndex < total

    return {
      success: true,
      data: {
        posts,
        total,
        hasMore,
        page,
        limit
      }
    }
  } catch (error) {
    console.error('获取文章列表失败:', error)
    return {
      success: false,
      error: error.message,
      data: {
        posts: [],
        total: 0,
        hasMore: false
      }
    }
  }
})
