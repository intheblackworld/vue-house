// 打包後執行：把 head.txt 的 SEO 設定寫進 dist/index.html，並加上打包日期
// 用法：yarn output（= vue-cli-service build && node head.js）
const fs = require('fs')
const path = require('path')

const distIndex = path.join(__dirname, 'dist', 'index.html')
const head = fs.readFileSync(path.join(__dirname, 'head.txt'), 'utf8')

const date = new Date().toLocaleDateString('zh-TW', {
  timeZone: 'Asia/Taipei',
  year: 'numeric',
  month: 'numeric',
  day: 'numeric'
}).replace(/\//g, '-')

let html = fs.readFileSync(distIndex, 'utf8')

// 將 head.txt 內容寫入 </head> 前
html = html.replace('</head>', `${head}\n</head>`)

// 加入打包日期
html = `<!-- ${date} -->\n${html}`

fs.writeFileSync(distIndex, html)

// 不要 service worker（禁止緩存）
const sw = path.join(__dirname, 'dist', 'service-worker.js')
if (fs.existsSync(sw)) fs.unlinkSync(sw)

console.log('\x1b[33m%s\x1b[0m', 'head.txt SEO 設定已寫入 index.html')
console.log('\x1b[33m%s\x1b[0m', '打包日期已寫入，service-worker.js 已刪除')
console.log('')
console.log('\x1b[36m%s\x1b[0m', '編譯完成')
