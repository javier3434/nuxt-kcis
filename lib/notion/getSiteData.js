import BLOG from '../../blog.config.js'
import { getDataFromCache, setDataToCache } from '../cache/memory-cache.js'
import getAllPageIds from './getAllPageIds.js'
import getPageProperties from './getPageProperties.js'
import { fetchInBatches, getPage } from './getPostBlocks.js'
import { NotionAPI } from 'notion-client'
import { idToUuid } from 'notion-utils'

/**
 * 获取博客数据 - 完全复制j-notion-blogs的实现
 * @param {*} pageId
 * @param {*} from
 * @returns
 */
export async function getGlobalData({
  pageId = BLOG.NOTION_PAGE_ID,
  from
}) {
  const siteIds = pageId?.split(',') || []
  let data = EmptyData(pageId)

  try {
    for (let index = 0; index < siteIds.length; index++) {
      const siteId = siteIds[index]
      data = await getNotionPageData({
        pageId: siteId,
        from
      })
    }
  } catch (error) {
    console.error('异常', error)
  }
  return data
}

/**
 * 获取指定notion的collection数据
 * @param pageId
 * @param from 请求来源
 * @returns {Promise<JSX.Element|*|*[]>}
 */
export async function getNotionPageData({ pageId, from }) {
  // 尝试从缓存获取
  const cacheKey = 'page_block_' + pageId
  let data = await getDataFromCache(cacheKey)
  if (data && data.pageIds?.length > 0) {
    console.log('[缓存命中]', `from:${from}`, `root-page-id:${pageId}`)
    return handleDataBeforeReturn(JSON.parse(JSON.stringify(data)))
  }

  // 从接口读取
  data = await getDataBaseInfoByNotionAPI({ pageId, from })
  // 存入缓存
  if (data) {
    await setDataToCache(cacheKey, data)
  }

  // 返回给前端的数据做处理
  return handleDataBeforeReturn(JSON.parse(JSON.stringify(data)))
}

/**
 * 返回给浏览器前端的数据处理
 * @param {*} db
 */
function handleDataBeforeReturn(db) {
  // 清理多余数据
  delete db.block
  delete db.schema
  delete db.rawMetadata
  delete db.pageIds
  delete db.viewIds
  delete db.collection
  delete db.collectionQuery
  delete db.collectionId
  delete db.collectionView

  return db
}

/**
 * 调用NotionAPI获取Page数据
 * @returns {Promise<JSX.Element|null|*>}
 */
async function getDataBaseInfoByNotionAPI({ pageId, from }) {
  console.log('[Fetching Data]', pageId, from)
  const pageRecordMap = await getPage(pageId, from)
  if (!pageRecordMap) {
    console.error('can`t get Notion Data ; Which id is: ', pageId)
    return EmptyData(pageId)
  }
  
  pageId = idToUuid(pageId)
  let block = pageRecordMap.block || {}
  const rawMetadata = block[pageId]?.value
  
  // Check Type Page-Database和Inline-Database
  if (
    rawMetadata?.type !== 'collection_view_page' &&
    rawMetadata?.type !== 'collection_view'
  ) {
    console.error(`pageId "${pageId}" is not a database`)
    return EmptyData(pageId)
  }
  
  const collection = Object.values(pageRecordMap.collection)[0]?.value || {}
  const collectionId = rawMetadata?.collection_id
  const collectionQuery = pageRecordMap.collection_query
  const collectionView = pageRecordMap.collection_view
  const schema = collection?.schema

  const viewIds = rawMetadata?.view_ids
  const collectionData = []

  const pageIds = getAllPageIds(
    collectionQuery,
    collectionId,
    collectionView,
    viewIds
  )

  if (pageIds?.length === 0) {
    console.error(
      '获取到的文章列表为空，请检查notion模板',
      collectionQuery,
      collection,
      collectionView,
      viewIds,
      pageRecordMap
    )
  } else {
    console.log('有效Page数量', pageIds?.length)
  }

  // 抓取主数据库最多抓取1000个blocks，溢出的数block这里统一抓取一遍
  const blockIdsNeedFetch = []
  for (let i = 0; i < pageIds.length; i++) {
    const id = pageIds[i]
    const value = block[id]?.value
    if (!value) {
      blockIdsNeedFetch.push(id)
    }
  }
  const fetchedBlocks = await fetchInBatches(blockIdsNeedFetch)
  block = Object.assign({}, block, fetchedBlocks)

  // 获取每篇文章基础数据
  for (let i = 0; i < pageIds.length; i++) {
    const id = pageIds[i]
    const value = block[id]?.value || fetchedBlocks[id]?.value
    const properties = await getPageProperties(
      id,
      value,
      schema,
      null,
      getTagOptions(schema)
    )

    if (properties) {
      collectionData.push(properties)
    }
  }

  // 站点基础信息
  const siteInfo = getSiteInfo({ collection, block, pageId })

  // 文章计数
  let postCount = 0

  // 查找所有的Post和Page
  const allPages = collectionData.filter(post => {
    if (post?.type === 'Post' && post.status === 'Published') {
      postCount++
    }
    return (
      post &&
      post?.slug &&
      (post?.status === 'Invisible' || post?.status === 'Published')
    )
  })

  // 按日期排序
  allPages.sort((a, b) => {
    return b?.publishDate - a?.publishDate
  })

  // 所有分类
  const categoryOptions = getAllCategories({
    allPages,
    categoryOptions: getCategoryOptions(schema)
  })
  
  // 所有标签
  const tagOptions = getAllTags({
    allPages,
    tagOptions: getTagOptions(schema)
  })

  return {
    siteInfo,
    allPages,
    collection,
    collectionQuery,
    collectionId,
    collectionView,
    viewIds,
    block,
    schema,
    tagOptions,
    categoryOptions,
    rawMetadata,
    postCount,
    pageIds
  }
}

/**
 * 获取标签选项
 * @param schema
 * @returns {undefined}
 */
function getTagOptions(schema) {
  if (!schema) return {}
  const tagSchema = Object.values(schema).find(
    e => e.name === BLOG.NOTION_PROPERTY_NAME.tags
  )
  return tagSchema?.options || []
}

/**
 * 获取分类选项
 * @param schema
 * @returns {{}|*|*[]}
 */
function getCategoryOptions(schema) {
  if (!schema) return {}
  const categorySchema = Object.values(schema).find(
    e => e.name === BLOG.NOTION_PROPERTY_NAME.category
  )
  return categorySchema?.options || []
}

/**
 * 站点信息
 * @param collection
 * @param block
 * @returns {Promise<{title,description,pageCover,icon}>}
 */
function getSiteInfo({ collection, block }) {
  const defaultTitle = BLOG.TITLE
  const defaultDescription = BLOG.DESCRIPTION
  const defaultIcon = '/favicon.png'
  const defaultLink = BLOG.LINK
  
  if (!collection && !block) {
    return {
      title: defaultTitle,
      description: defaultDescription,
      pageCover: '',
      icon: defaultIcon,
      link: defaultLink
    }
  }

  const title = collection?.name?.[0][0] || defaultTitle
  const description = collection?.description
    ? Object.assign(collection).description[0][0]
    : defaultDescription

  const pageCover = collection?.cover || ''
  const icon = collection?.icon || defaultIcon
  const link = defaultLink

  return { title, description, pageCover, icon, link }
}

/**
 * 获取所有分类
 * @param {*} param0 
 * @returns 
 */
function getAllCategories({ allPages, categoryOptions }) {
  const categories = new Set()
  allPages?.forEach(page => {
    if (page.category) {
      categories.add(page.category)
    }
  })
  return Array.from(categories)
}

/**
 * 获取所有标签
 * @param {*} param0 
 * @returns 
 */
function getAllTags({ allPages, tagOptions }) {
  const tags = new Set()
  allPages?.forEach(page => {
    if (page.tags) {
      page.tags.forEach(tag => tags.add(tag))
    }
  })
  return Array.from(tags)
}

// 没有数据时返回
const EmptyData = pageId => {
  const empty = {
    siteInfo: getSiteInfo({}),
    allPages: [
      {
        id: 1,
        title: `无法获取Notion数据，请检查Notion_ID： \n 当前 ${pageId}`,
        summary:
          '访问文档获取帮助→ https://tangly1024.com/article/vercel-deploy-notion-next',
        status: 'Published',
        type: 'Post',
        slug: '13a171332816461db29d50e9f575b00d',
        pageCoverThumbnail: '',
        date: {
          start_date: '2023-04-24',
          lastEditedDay: '2023-04-24',
          tagItems: []
        }
      }
    ],
    collection: [],
    collectionQuery: {},
    collectionId: null,
    collectionView: {},
    viewIds: [],
    block: {},
    schema: {},
    tagOptions: [],
    categoryOptions: [],
    rawMetadata: {},
    postCount: 1,
    pageIds: []
  }
  return empty
}
