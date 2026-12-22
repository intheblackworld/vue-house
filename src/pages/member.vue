<template>
  <div class="bg">
    <vue-lazy-component class="section" id="section1" style="">
      <Section1 />
    </vue-lazy-component>
    <vue-lazy-component class="section" id="section2" style="">
      <div class="container">
        <router-view></router-view>
      </div>
    </vue-lazy-component>
  </div>
</template>
<style lang="scss" scoped>
@import '@/assets/style/function.scss';
.container {
  width: size(1240);
  margin: size(90) auto;

  @include md {
    width: 100%;
    margin: sizem(30) auto;
  }
}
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
import Section1 from '@/projects/shin-lan/member/Section1.vue'

export default {
  name: 'member',
  // SEO：接在「欣聯建設 | 合聯營造-」後面（會員內頁共用）
  pageTitle: '會員專區',
  components: {
    Section1,
    // Section2,
  },

  data() {
    return {

    }
  },

  computed: {

  },

  mounted() {
    if (!this.$store.getters['user/isLogin']) {
      this.$router.push('/member')
    }
  },

  methods: {},

  watch: {

  },
}
</script>
