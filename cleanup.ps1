# 得邦官網：把沒在用的雜檔移到 _to_delete（確認 yarn output 正常後，再整個刪掉 _to_delete）
$root = $PSScriptRoot
$dest = Join-Path $root "_to_delete"
$items = @(
  'contact-form.php',
  'head.php',
  'php-mailer',
  'php-mailer.zip',
  'yarn-error.log',
  'src\projects\!ycfy',
  'src\projects\base',
  'src\projects\cj',
  'src\projects\cjt',
  'src\projects\dc',
  'src\projects\ded',
  'src\projects\dss',
  'src\projects\dunnanhowhow',
  'src\projects\fs',
  'src\projects\default.vue',
  'src\projects\db\news\Section2 copy.vue',
  'src\projects\db\past',
  'src\components\Order.vue',
  'src\components\SimpleOrder.vue',
  'src\components\HouseInfo.vue',
  'src\components\GoogleMap.vue',
  'src\components\Map.vue',
  'src\components\Parallax.vue',
  'src\components\VideoBg.vue',
  'src\components\VideoSection1.vue',
  'src\components\LeafFlow.vue',
  'src\layouts\ContactSection.vue',
  'src\layouts\SideNavigation.vue',
  'src\pages\Temporay.vue',
  'src\pages\Past.vue',
  'src\info\meta.js'
)

foreach ($i in $items) {
  $src = Join-Path $root $i
  if (Test-Path -LiteralPath $src) {
    $target = Join-Path $dest $i
    New-Item -ItemType Directory -Force -Path (Split-Path $target) | Out-Null
    Move-Item -LiteralPath $src -Destination $target
    Write-Host "已移動 $i"
  } else { Write-Host "找不到 $i（略過）" -ForegroundColor DarkGray }
}
Write-Host "完成，請執行 yarn output 確認可以正常打包" -ForegroundColor Cyan
