import { getGlobalData } from './lib/notion/getSiteData.js'

async function testNotionIntegration() {
  console.log('开始测试完整的Notion集成...')
  
  const pageId = 'af9ecdfb04814e89a092fa01a452970c'
  const accessToken = process.env.NOTION_ACCESS_TOKEN
  
  console.log('Page ID:', pageId ? `${pageId.substring(0, 8)}...` : 'Not set')
  console.log('Access Token:', accessToken ? 'Set' : 'Not set')
  
  if (!pageId) {
    console.error('❌ NOTION_PAGE_ID 未设置')
    return
  }
  
  try {
    console.log('正在获取站点数据...')
    const siteData = await getGlobalData({
      pageId: pageId,
      from: 'test-script'
    })
    
    console.log('✅ 成功获取站点数据')
    console.log('站点信息:', siteData.siteInfo)
    console.log('文章总数:', siteData.allPages?.length || 0)
    console.log('已发布文章数:', siteData.postCount || 0)
    console.log('分类数量:', siteData.categoryOptions?.length || 0)
    console.log('标签数量:', siteData.tagOptions?.length || 0)
    
    // 显示前几篇文章
    if (siteData.allPages && siteData.allPages.length > 0) {
      console.log('\n前3篇文章:')
      siteData.allPages.slice(0, 3).forEach((post, index) => {
        console.log(`${index + 1}. ${post.title}`)
        console.log(`   状态: ${post.status}`)
        console.log(`   类型: ${post.type}`)
        console.log(`   分类: ${post.category || '无'}`)
        console.log(`   标签: ${post.tags?.join(', ') || '无'}`)
        console.log(`   发布日期: ${post.publishDate || '无'}`)
        console.log(`   Slug: ${post.slug}`)
        console.log('')
      })
    }
    
    // 测试获取单篇文章内容
    const publishedPosts = siteData.allPages?.filter(p => p.type === 'Post' && p.status === 'Published')
    if (publishedPosts && publishedPosts.length > 0) {
      const firstPost = publishedPosts[0]
      console.log(`正在测试获取文章内容: ${firstPost.title}`)
      
      const { getPage } = await import('./lib/notion/getPostBlocks.js')
      const pageContent = await getPage(firstPost.id, 'test-content')
      
      if (pageContent) {
        console.log('✅ 成功获取文章内容')
        console.log('内容块数量:', Object.keys(pageContent.block || {}).length)
      } else {
        console.log('❌ 获取文章内容失败')
      }
    }
    
  } catch (error) {
    console.error('❌ 测试失败:', error.message)
    console.error('错误详情:', error)
  }
}

testNotionIntegration()
