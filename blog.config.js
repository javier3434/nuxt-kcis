const BLOG = {
  // Notion页面ID - 重要！从你的Notion页面URL中获取
  NOTION_PAGE_ID: process.env.NOTION_PAGE_ID || 'af9ecdfb04814e89a092fa01a452970c',
  
  // Notion访问令牌 - 可选，如果页面是公开的可以留空
  NOTION_ACCESS_TOKEN: process.env.NOTION_ACCESS_TOKEN || null,
  
  // Notion域名
  NOTION_HOST: process.env.NOTION_HOST || 'https://www.notion.so',
  
  // 网站基本信息
  TITLE: process.env.TITLE || 'KCIS Blog',
  DESCRIPTION: process.env.DESCRIPTION || 'A blog powered by Notion',
  AUTHOR: process.env.AUTHOR || 'KCIS',
  BIO: process.env.BIO || 'KCIS官方博客',
  LINK: process.env.LINK || 'https://kcis.com',
  KEYWORDS: process.env.KEYWORDS || 'KCIS, Notion, 博客',
  LANG: process.env.LANG || 'zh-CN',
  
  // 文章相关配置
  POSTS_PER_PAGE: process.env.POSTS_PER_PAGE || 12,
  POST_URL_PREFIX: process.env.POST_URL_PREFIX || 'article',
  POSTS_SORT_BY: process.env.POSTS_SORT_BY || 'notion',
  
  // 自定义配置notion数据库字段名
  NOTION_PROPERTY_NAME: {
    password: process.env.NOTION_PROPERTY_PASSWORD || 'password',
    type: process.env.NOTION_PROPERTY_TYPE || 'type',
    type_post: process.env.NOTION_PROPERTY_TYPE_POST || 'Post',
    type_page: process.env.NOTION_PROPERTY_TYPE_PAGE || 'Page',
    type_notice: process.env.NOTION_PROPERTY_TYPE_NOTICE || 'Notice',
    type_menu: process.env.NOTION_PROPERTY_TYPE_MENU || 'Menu',
    type_sub_menu: process.env.NOTION_PROPERTY_TYPE_SUB_MENU || 'SubMenu',
    title: process.env.NOTION_PROPERTY_TITLE || 'title',
    status: process.env.NOTION_PROPERTY_STATUS || 'status',
    status_publish: process.env.NOTION_PROPERTY_STATUS_PUBLISH || 'Published',
    status_invisible: process.env.NOTION_PROPERTY_STATUS_INVISIBLE || 'Invisible',
    summary: process.env.NOTION_PROPERTY_SUMMARY || 'summary',
    slug: process.env.NOTION_PROPERTY_SLUG || 'slug',
    category: process.env.NOTION_PROPERTY_CATEGORY || 'category',
    date: process.env.NOTION_PROPERTY_DATE || 'date',
    tags: process.env.NOTION_PROPERTY_TAGS || 'tags',
    icon: process.env.NOTION_PROPERTY_ICON || 'icon',
    ext: process.env.NOTION_PROPERTY_EXT || 'ext'
  }
}

export default BLOG
