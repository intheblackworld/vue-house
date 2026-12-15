#!/usr/bin/env sh

# 确保脚本抛出遇到的错误
set -e

rm -rf dist
echo "清除舊的 dist"

echo "開始 build（含寫入 head.txt SEO）"
yarn output
echo "build 結束"
