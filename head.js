// 打包後處理：npm run output
// 1. 把 head.txt（SEO）寫進 dist/index.html 的 </head> 前
// 2. 加入打包日期
// 3. 刪除 service-worker.js（禁止緩存）與舊的 head.php
const fs = require('fs')
const path = require('path')

const dist = path.join(__dirname, 'dist')
const indexFile = path.join(dist, 'index.html')

const date = new Date().toLocaleDateString('zh-TW', {
  timeZone: 'Asia/Taipei',
  year: 'numeric',
  month: 'numeric',
  day: 'numeric'
}).replace(/\//g, '-')

const head = fs.readFileSync(path.join(__dirname, 'head.txt'), 'utf8')
let html = fs.readFileSync(indexFile, 'utf8')

html = html.replace('</head>', `${head}\n</head>`)
html = `<!-- ${date} -->\n${html}`
fs.writeFileSync(indexFile, html)
console.log('\x1b[33m%s\x1b[0m', 'head.txt SEO 設定已寫入 index.html')

;['service-worker.js', 'head.php'].forEach((f) => {
  const p = path.join(dist, f)
  if (fs.existsSync(p)) {
    fs.unlinkSync(p)
    console.log('\x1b[33m%s\x1b[0m', `已刪除 dist/${f}`)
  }
})

console.log('')
console.log('\x1b[36m%s\x1b[0m', '編譯完成')
