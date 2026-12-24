<template>
  <div class="section2">
    <div class="container">
      <div class="typelist">
        <div class="head">
          <div class="pages" @click="goBack">
            <img
              src="data:image/svg+xml,%3Csvg viewBox='0 10 16 16' fill='%23333' xmlns='http://www.w3.org/2000/svg'%3E%3Cpath d='M10.5,10v3.7h-4.5c-8,0-8,12.3,0,12.3h3.3v-2.8h-3.3c-4.4,0-4.4-6.7,0-6.7h4.5v3.7l5.5-5.1-5.5-5.1Z' fill='%23333'/%3E%3C/svg%3E%0A"
              alt="回都更列表">回都更列表
          </div>
          <div class="current-tab">欣聯建設於台北市大安區復興段一小段都市更新案</div>
          <!-- <div class="pages flex-ac">
            <div class="page-btn flex-c" v-for="(page, index) in pages" :key="`page-btn-${index}`" @click="changePage(index)">{{page}}</div>
          </div> -->
        </div>
          <div class="update-info typr6">
         <div class="img"><img src="../../shin-lan/renewal/type7/1.jpg" alt="">
            <div class="caption">外觀3D模擬示意圖</div>
          </div>
            <ul>
              <li>
                <strong>更新單元範圍：</strong>
                臺北市大安區復興段一小段360、366、367地號(共3筆)
              </li>

              <li>
                <strong>基地面積：</strong> 1,701.00㎡
              </li>

              <li>
                <strong>興建規模：</strong> 地上1棟23層、1棟13層、地下5層
              </li>

              <li>
                <strong>實施者：</strong> 欣聯建設開發股份有限公司
              </li>

              <li>
                <strong>規劃單位：</strong> 安邦工程顧問股份有限公司
              </li>
            </ul>
            <!--
          <div class="img3"><img src="../../shin-lan/renewal/type6/1.jpg" alt="">
            <div class="caption">外觀3D模擬示意圖</div>
          </div>
          <div class="img3"><img src="../../shin-lan/renewal/type6/2.jpg" alt="">
            <div class="caption">外觀3D模擬示意圖</div>
          </div>
          <div class="img3"><img src="../../shin-lan/renewal/type6/3.jpg" alt="">
            <div class="caption">外觀3D模擬示意圖</div>
          </div>
          <div class="img3"><img src="../../shin-lan/renewal/type6/4.jpg" alt="">
            <div class="caption">外觀3D模擬示意圖</div>
          </div> -->
          </div>

        <!-- 相片牆：照片放在 type7/1、type7/2，檔名用數字 1.jpg、2.jpg… 依序顯示 -->
        <div class="gallery" v-for="(group, g) in gallery" :key="g">
          <h3 class="gallery-title">{{ group.title }}</h3>
          <div class="gallery-grid">
            <img v-for="(src, i) in group.imgs" :key="src" :src="src" :alt="`${group.title} ${i + 1}`" loading="lazy" @click="open(g, i)">
          </div>
        </div>
        <!-- 底部回列表按鈕（同上方） -->
        <div class="back-bottom">
          <div class="pages" @click="goBack">
              <img
                src="data:image/svg+xml,%3Csvg viewBox='0 10 16 16' fill='%23333' xmlns='http://www.w3.org/2000/svg'%3E%3Cpath d='M10.5,10v3.7h-4.5c-8,0-8,12.3,0,12.3h3.3v-2.8h-3.3c-4.4,0-4.4-6.7,0-6.7h4.5v3.7l5.5-5.1-5.5-5.1Z' fill='%23333'/%3E%3C/svg%3E%0A"
                alt="回都更列表">回都更列表
          </div>
        </div>
      </div>
    </div>

    <!-- 點照片放大 -->
    <div class="lightbox" v-if="box" @click.self="box = null" @touchstart="touchStart" @touchend="touchEnd">
      <img :src="gallery[box.g].imgs[box.i]" alt="">
      <div class="lb-btn lb-prev" @click="go(-1)">‹</div>
      <div class="lb-btn lb-next" @click="go(1)">›</div>
      <div class="lb-btn lb-close" @click="box = null">×</div>
      <div class="lb-count">{{ box.i + 1 }} / {{ gallery[box.g].imgs.length }}</div>
    </div>
  </div>
</template>
<style lang="scss" scoped>
@import '@/assets/style/function.scss';
@import '@/assets/style/renewal.scss';

.gallery {
  margin-top: 3em;
}
.gallery-title {
  font-size: 1.2em;
  margin-bottom: 0.8em;
  text-align: left;
}
.gallery-grid {
  display: grid;
  grid-template-columns: repeat(3, 1fr);
  gap: 10px;
  img {
    width: 100%;
    aspect-ratio: 4 / 3;
    object-fit: cover;
    border: 1px solid #ddd;
    cursor: pointer;
    transition: opacity 0.2s;
    &:hover {
      opacity: 0.8;
    }
  }
}
.lightbox {
  position: fixed;
  inset: 0;
  z-index: 9999;
  background: rgba(0, 0, 0, 0.92);
  display: flex;
  align-items: center;
  justify-content: center;
  img {
    max-width: 90vw;
    max-height: 88vh;
    object-fit: contain;
  }
}
.lb-btn {
  position: absolute;
  color: #fff;
  font-size: 50px;
  line-height: 1;
  padding: 10px 16px;
  cursor: pointer;
  user-select: none;
}
.lb-prev {
  left: 10px;
  top: 50%;
  transform: translateY(-50%);
}
.lb-next {
  right: 10px;
  top: 50%;
  transform: translateY(-50%);
}
.lb-close {
  top: 10px;
  right: 10px;
  font-size: 40px;
}
.lb-count {
  position: absolute;
  bottom: 15px;
  color: #fff;
  font-size: 14px;
}
@media screen and (max-width: 767px) {
  .gallery-grid {
  grid-template-columns: repeat(2, 1fr);
    gap: 5px;
  }
  .lb-btn {
    font-size: 36px;
    padding: 8px 10px;
  }
  // 手機版：左右箭頭移到下方，和頁數同一行
  .lb-prev,
  .lb-next {
    top: auto;
    bottom: 0;
    transform: none;
  }
  .lb-prev {
    left: calc(50% - 90px);
  }
  .lb-next {
    right: calc(50% - 90px);
    left: auto;
  }
  .lb-count {
    bottom: 16px;
  }
.lightbox {
  img {
    max-width: 100vw;
  }
}
}


</style>


<script>
import { isPC, isMobile, isTablet } from '@/utils'
import info from '@/info'

// 讀取資料夾內所有圖片，依檔名數字排序（1.jpg、2.jpg … 10.jpg）
const load = (ctx) =>
  ctx
    .keys()
    .sort((a, b) => parseInt(a.replace(/\D/g, ''), 10) - parseInt(b.replace(/\D/g, ''), 10))
    .map(ctx)

export default {
  name: 'renewal-detail',

  // SEO：接在「欣聯建設 | 合聯營造-」後面
  pageTitle: '台北市大安區復興段一小段都市更新案',

  data() {
    return {
      info,
      gallery: [
        { title: '事業計畫公聽會公告', imgs: load(require.context('./type7/1', false, /\.(jpe?g|png|webp)$/)) },
        { title: '事業計畫公聽會簡報', imgs: load(require.context('./type7/2', false, /\.(jpe?g|png|webp)$/)) },
      ],
      box: null, // 放大中的照片 { g: 第幾組, i: 第幾張 }
      touchX: 0,
      touchY: 0,
    }
  },

  computed: {
    isPC: () => isPC,
    isMobile: () => isMobile,
    isTablet: () => isTablet
  },

  mounted() {
    window.addEventListener('keydown', this.onKey)
  },

  beforeDestroy() {
    window.removeEventListener('keydown', this.onKey)
  },

  methods: {
    open(g, i) {
      this.box = { g, i }
    },
    go(step) {
      const len = this.gallery[this.box.g].imgs.length
      this.box = { g: this.box.g, i: (this.box.i + step + len) % len }
    },
    touchStart(e) {
      this.touchX = e.changedTouches[0].clientX
      this.touchY = e.changedTouches[0].clientY
    },
    // 左右滑動換圖：橫向滑超過 50px 才算
    touchEnd(e) {
      const dx = e.changedTouches[0].clientX - this.touchX
      const dy = e.changedTouches[0].clientY - this.touchY
      if (Math.abs(dx) > 50 && Math.abs(dx) > Math.abs(dy)) this.go(dx < 0 ? 1 : -1)
    },
    onKey(e) {
      if (!this.box) return
      if (e.key === 'ArrowLeft') this.go(-1)
      if (e.key === 'ArrowRight') this.go(1)
      if (e.key === 'Escape') this.box = null
    },
    goBack() {
      if (window.history.length > 1) {
        this.$router.back()
      } else {
        this.$router.push('/renewal')
      }
    }
  }
}
</script>