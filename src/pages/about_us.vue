<template>
  <div class="bg">
    <div class="section" id="section1" style="">
      <Section1 />
    </div>
    <div class="section" id="section2" style="">
      <Section2 />
    </div>
    <div class="section" id="section3" style="">
      <Section3 />
    </div>
    <div class="section" id="section4" style="">
      <Section4 />
    </div>
    <div class="section" id="section5" style="">
      <Section5 />
    </div>
  </div>
</template>
<style lang="scss" scoped>
@import '@/assets/style/variableColor.scss';
// .bg {
//   background-size: cover;
//   background-position: center;
//   width: 100vw;
//   height: 100vh;
// }
@media screen and (max-width: 767px) {
  .bg {
  }
}
</style>

<script>
import Section1 from '@/projects/shin-lan/about_us/Section1.vue'
import Section2 from '@/projects/shin-lan/about_us/Section2.vue'
import Section3 from '@/projects/shin-lan/about_us/Section3.vue'
import Section4 from '@/projects/shin-lan/about_us/Section4.vue'
import Section5 from '@/projects/shin-lan/about_us/Section5.vue'
export default {
  name: 'about_us',
  // SEO：接在「欣聯建設 | 合聯營造-」後面
  pageTitle: '關於我們',
  components: {
    Section1,
    Section2,
    Section3,
    Section4,
    Section5,
  },

  data() {
    return {

    }
  },

  computed: {

  },

  mounted() {
    setTimeout(() => {
      this.$scrollTo(this.$route.hash, 500)
    }, 500)
  },

  methods: {},

  watch: {

  },
}
</script>
