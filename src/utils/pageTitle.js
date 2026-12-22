// 每頁 SEO title
// 用法：在頁面的 export default 裡加一行 pageTitle: '要接在後面的文字'
// 沒有加的頁面只顯示 BASE_TITLE（文字需與 head.txt 的 title 一致）
const BASE_TITLE = '欣聯建設 | 合聯營造'
const SITE_URL = 'https://shin-lan.com'

function getPageTitle(route) {
  return route.matched.reduce((result, record) => {
    const page = record.components.default
    const title = page && page.pageTitle
    return (typeof title === 'function' ? title(route) : title) || result
  }, '')
}

export default function setupPageTitle(router) {
  router.afterEach(to => {
    const pageTitle = getPageTitle(to)
    document.title = pageTitle ? `${BASE_TITLE}-${pageTitle}` : BASE_TITLE

    // 每頁的 canonical 都指向自己的網址（只保留 type 參數，去掉 utm 等追蹤碼）
    let canonical = document.querySelector('link[rel="canonical"]')
    if (!canonical) {
      canonical = document.createElement('link')
      canonical.rel = 'canonical'
      document.head.appendChild(canonical)
    }
    const path = to.path.replace(/\/+$/, '') || '/'
    const type = to.query.type ? `?type=${encodeURIComponent(to.query.type)}` : ''
    canonical.href = `${SITE_URL}${path}${type}`
  })
}
