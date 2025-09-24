/**
 * 获取所有页面ID - 完全复制j-notion-blogs的实现
 * @param {*} collectionQuery 
 * @param {*} collectionId 
 * @param {*} collectionView 
 * @param {*} viewIds 
 * @returns 
 */
import BLOG from '../../blog.config.js'
export default function getAllPageIds(collectionQuery, collectionId, collectionView, viewIds) {
  if (!collectionQuery && !collectionView) {
    return []
  }
  
  // 优先按照第一个视图排序
  let pageIds = []
  try {
    if (viewIds && viewIds.length > 0) {
      const ids = collectionQuery[collectionId][viewIds[0]]?.collection_group_results?.blockIds
      for (const id of ids) {
        pageIds.push(id)
      }
    }
  } catch (error) {
    // 忽略错误
  }

  // 否则按照数据库原始排序
  if (pageIds.length === 0 && collectionQuery && Object.values(collectionQuery).length > 0) {
    const pageSet = new Set()
    Object.values(collectionQuery[collectionId]).forEach(view => {
      view?.blockIds?.forEach(id => pageSet.add(id)) // group视图
      view?.collection_group_results?.blockIds?.forEach(id => pageSet.add(id)) // table视图
    })
    pageIds = [...pageSet]
  }
  
  return pageIds
}
