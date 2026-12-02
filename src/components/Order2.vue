<template>
  <div class="order-bg">
    <h3 class="order-subtitle" v-html="order.subTitle"></h3>
    <div class="order-title" v-html="order.title" data-aos="fade-down" data-aos-delay="0"></div>
    <div class="order">
      <div class="form">
        <div class="group">
          <!-- <div class="form-hint">* 每個欄位都是必填欄位</div> -->
          <div class="row" data-aos="fade-down" data-aos-delay="100">
            <el-input id="form-name" v-model="form.name" placeholder="姓名 (必填)"></el-input>
          </div>
          <div class="row" data-aos="fade-down" data-aos-delay="200">
            <el-input id="form-phone" v-model="form.phone" placeholder="電話 (必填)"></el-input>
          </div>
          <div class="row" data-aos="fade-down" data-aos-delay="200">
            <el-input id="form-phone" v-model="form.type" placeholder="想了解的建案"></el-input>
          </div>
          <div class="row">
            <el-input type="textarea" :rows="5" placeholder="請輸入您的留言，將有專人為您服務" v-model="form.msg"></el-input>
          </div>
          <div class="control" data-aos="fade-down" data-aos-delay="500">
            <div class="control-desc">
              <p>您所登錄的個人資料將作為以下用途</p>
              <p>
                (一)本網站所載之相關事項通知<br />
                (二)客戶管理與服務<br />
                (三)本公司行銷業務之推廣
              </p>
            </div>
            <el-checkbox v-model="checked">
              <div>
                本人知悉並同意
                <span @click="showPolicyDialog">「個資告知事項聲明」</span>
                內容
              </div>
            </el-checkbox>
          </div>
          <div style="margin: 0 auto;z-index:2;" v-if="!isMobile" data-aos="fade-down" data-aos-delay="600">
            <vue-recaptcha ref="recaptcha" :sitekey="info.recaptcha_site_key_v2" @verify="onRecaptchaVerify" @expired="onRecaptchaExpired" :loadRecaptchaScript="true"></vue-recaptcha>
          </div>
          <div style="margin: 0 auto;z-index:2;" v-if="isMobile">
            <vue-recaptcha ref="recaptcha" :sitekey="info.recaptcha_site_key_v2" @verify="onRecaptchaVerify" @expired="onRecaptchaExpired" :loadRecaptchaScript="true"></vue-recaptcha>
          </div>
          <el-button class="form-submit flex-c" type="primary" @click="submit" :loading="isSubmit">確認送出</el-button>
        </div>
        <div class="group">
          <iframe class="google-map" title="googlemap" :src="googleSrc" width="100%" height="535" frameborder="0" style="border: 0" allowfullscreen />
          <div class="control" data-aos="fade-down" data-aos-delay="500">
            <div class="control-desc">
              <p>電話 {{info.phone}}<br />
                信箱 {{info.email}}<br />
                地址 {{info.address}}</p>
            </div>
          </div>
        </div>
      </div>
      <!-- <img src="./" alt="" class="bottom-img"> -->
      <Loading :loading="isSubmit" :isOpacity="true" />
    </div>
    <PolicyDialog :policyVisible="policyVisible" />
  </div>
</template>

<script>
// 2026-12 換新發信系統（A + B + C）
import ContactInfo from '@/components/ContactInfo.vue'
import PolicyDialog from '@/components/PolicyDialog.vue'
import info from '@/info'
import { cityList, renderAreaList } from '@/info/address'
import { isMobile } from '@/utils'
import Loading from '@/components/Loading.vue'
import VueRecaptcha from 'vue-recaptcha'

export default {
  name: 'order',
  components: {
    PolicyDialog,
    Loading,
    VueRecaptcha,
  },

  data() {
    return {
      cityList,
      info,
      order: info.order,
      isMobile,
      googleSrc: info.googleSrc,
      form: {
        name: '',
        phone: '',
        email: '',
        city: '',
        area: '',
        msg: '',
        type: '',
        time_start: '',
        time_end: '',
      },
      checked: false,
      isSubmit: false,
      isVerify: false, // google 機器人驗證
      recaptchaToken: '',
      policyVisible: false,
      showValidateDialog: false,
    }
  },

  methods: {
    showPolicyDialog() {
      this.policyVisible = true;
    },
    hidePolicyDialog() {
      this.policyVisible = false;
    },

    onRecaptchaVerify(token) {
      this.isVerify = true
      this.recaptchaToken = token
    },
    onRecaptchaExpired() {
      this.isVerify = false
      this.recaptchaToken = ''
    },
    resetRecaptcha() {
      this.isVerify = false
      this.recaptchaToken = ''
      if (this.$refs.recaptcha && this.$refs.recaptcha.reset) this.$refs.recaptcha.reset()
    },

    notify(title, text) {
      const h = this.$createElement;
      this.$notify({
        title,
        message: h("i", { style: "color: #82191d" }, text),
      });
    },

    async submit() {
      if (this.isSubmit) return

      // 1. 必填檢查（按鈕不鎖，未填的項目跳提醒）
      const unfill = []
      if (!this.form.name) unfill.push('姓名')
      if (!this.form.phone) unfill.push('電話')
      if (!this.checked) unfill.push('個資告知事項聲明')
      if (!this.isVerify || !this.recaptchaToken) unfill.push('我不是機器人')
      if (unfill.length) {
        this.notify('請填寫必填欄位', `請填寫：${unfill.join('、')}`)
        return
      }
      if (!/^\d{10}$/.test(this.form.phone)) {
        this.notify('格式錯誤', '「電話」需為 10 碼數字')
        return
      }

      this.isSubmit = true

      const urlParams = new URLSearchParams(window.location.search)
      const utm = {
        utm_source: urlParams.get('utm_source') || 'null',
        utm_medium: urlParams.get('utm_medium') || 'null',
        utm_content: urlParams.get('utm_content') || 'null',
        utm_campaign: urlParams.get('utm_campaign') || 'null',
      }

      // 留言：沒填一律送「無留言」（B 系統留言空白會被擋）
      const msgText = (this.form.msg || '').trim() || '無留言'
      // 「想了解的建案」併進留言（B、C 用；A 有獨立欄位）
      const combinedMsg = this.form.type
        ? `想了解的建案：${this.form.type} / 留言：${msgText}`
        : msgText

      // ==========================
      // A 系統 (leads.lixin - 主要系統)
      // ==========================
      const presendA = {
        caseId: info.caseid,
        form: {
          name: this.form.name,
          phone: this.form.phone,
          note: msgText,
          interest_case: this.form.type || '', // 想了解的建案（A 有獨立欄位）
          ...utm,
        },
        validation: {
          siteKey: info.recaptcha_site_key_v2,
          recaptchaToken: this.recaptchaToken,
        },
      }
      if (this.form.email) presendA.form.email = this.form.email

      // ==========================
      // B 系統 (service-sys - 舊系統，欄位維持原本)
      // ==========================
      const presendB = new FormData()
      presendB.append('name', this.form.name)
      presendB.append('phone', this.form.phone)
      presendB.append('email', this.form.email)
      presendB.append('msg', combinedMsg)
      presendB.append('message', combinedMsg)
      presendB.append('case_code', info.case_code)
      presendB.append('room_type', this.form.type || '')
      Object.entries(utm).forEach(([k, v]) => presendB.append(k, v))

      // ==========================
      // C 系統 (Google Apps Script 備份) - 日期固定台灣時間
      // ==========================
      const t = new Date(Date.now() + 8 * 60 * 60 * 1000)
      const pad = (n) => String(n).padStart(2, '0')
      const date = `${t.getUTCFullYear()}-${pad(t.getUTCMonth() + 1)}-${pad(t.getUTCDate())} ${pad(t.getUTCHours())}:${pad(t.getUTCMinutes())}:${pad(t.getUTCSeconds())}`

      const scriptParams = new URLSearchParams()
      scriptParams.append('name', this.form.name)
      scriptParams.append('phone', this.form.phone)
      scriptParams.append('email', this.form.email || '')
      scriptParams.append('cityarea', `${this.form.city || ''}${this.form.area || ''}`)
      scriptParams.append('msg', combinedMsg)
      Object.entries(utm).forEach(([k, v]) => scriptParams.append(k, v))
      scriptParams.append('date', date)
      scriptParams.append('campaign_name', info.caseName || '')
      const scriptUrl = `https://script.google.com/macros/s/AKfycbyQKCOhxPqCrLXWdxsAaAH06Zwz_p6mZ5swK80USQ/exec?${scriptParams.toString()}`

      try {
        // C：備份，不等待
        fetch(scriptUrl, { method: 'GET', mode: 'no-cors', keepalive: true }).catch(() => { })

        // B：過渡期仍使用，不擋跳轉
        fetch('https://service-sys.lixin.com.tw/reserve/' + info.caseid, {
          method: 'POST',
          body: presendB,
          keepalive: true,
        }).catch((e) => console.warn('B 系統送出失敗', e))

        // A：主要系統，成功才跳轉
        const resA = await fetch('https://leads.lixin.com.tw/submit', {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify(presendA),
          keepalive: true,
        })
        if (!resA.ok) throw new Error('A not ok')

        window.location.href = 'formThanks'
      } catch (err) {
        console.error('A 系統送出失敗:', err)
        this.notify('送出失敗', '請重新勾選「我不是機器人」後再試一次')
        this.resetRecaptcha()
        this.isSubmit = false
      }
    },
  },
}
</script>

<style lang="scss" scoped>
@import '@/assets/style/variableColor.scss';
@import '@/assets/style/function.scss';
.bg-img {
  width: 100vw;
  position: absolute;
  top: 0;
  left: 0;
  height: auto;
  display: block;
  object-fit: cover;
  // mix-blend-mode: screen;
  //background: ("~@/projects/fs/order/bg_m.jpg");
  &.no-mix {
    mix-blend-mode: normal;
    height: 100%;
  }
}
.order-bg {
  // background-color: $order_bg_color;
  width: 100vw;
  height: auto;
  background-image: $order_bg_image;
  background-repeat: repeat;
  // position: relative;
  // background-size: 100vw auto;
  background-attachment: fixed;
  background-position: 80% 0%;
  overflow: hidden;
  font-family: $family3;
  input,
  textarea,
  button {
    font-family: $family3;
  }
  .order-title {
    font-family: $family2;
    width: 100vw;
    padding-top: size(10);
    font-size: size(58.7);
    font-weight: 500;
    font-stretch: normal;
    font-style: normal;
    line-height: 1.2;
    letter-spacing: size(11.69);
    text-align: center;
    color: #ffffff;
    color: $order_title_color;
  }

  .order-subtitle {
    width: 100vw;
    font-size: size(37.4);
    font-weight: normal;
    font-stretch: normal;
    font-style: normal;
    line-height: 1.2;
    letter-spacing: normal;
    text-align: center;
    color: $order_subtitle_color;
    padding-top: size(96);
  }

  .order {
    width: size(1440);
    margin:3vw auto;
    display: flex;
    flex-direction: column;
    margin-bottom: 3rem;
    justify-content: space-between;
  }

  .form-hint {
    font-size: 18px;
    font-weight: 500;
    font-stretch: normal;
    font-style: normal;
    line-height: 30px;
    letter-spacing: 0.02em;
    text-align: left;
    color: $order_subtitle_color;
    margin-bottom: 5px;
  }

  .form {
    width: 100%;
    display: flex;
    align-items: flex-start;
    margin: 0 auto;
    justify-content: space-between;
    > .group {
      // flex: 1;
      align-items: flex-start;
      &:nth-child(1) {
        margin: 0 size(40) 0 0;
      }
    }
  }

  .group {
    flex: 1 1 auto;
    // height: 250px;
    margin-bottom: 40px;

    // &:nth-child(1) {
    //   border-right: 1px solid rgba(0, 0, 0, 0.2);
    //   padding: 0 29px 0 0;
    //   .row {
    //     justify-content: flex-start;
    //   }
    // }

    // &:nth-child(2) {
    //   .row {
    //     justify-content: flex-end;
    //     align-items: flex-start;
    //     height: 100%;
    //   }
    // }
  }

  .row {
    display: flex;
    align-items: center;
    margin-bottom: 15px;

    &.house {
      margin-top: 50px;
    }

    &:nth-last-child(1) {
      margin-bottom: 0;
    }

    label {
      width: size(92);
      font-size: size(16);
      opacity: 0.8;
      font-weight: bold;
      color: $order_input_label_color;
    }
  }

  .control {
    margin-top: 0px;
    margin-bottom: 20px;
  }

  .control-desc {
    font-size: size(20);
    font-weight: 500;
    font-stretch: normal;
    font-style: normal;
    line-height: 1.6;
    letter-spacing: 0.02em;
    text-align: left;
    color: #ffffff;

    p {
      line-height: 1.5;
      margin-bottom: 12px;
    }
  }

  .google-map {
   // margin-top: 35px;
    margin-bottom: 15px;
  }
}
.el-textarea .el-textarea__inner,
.el-input__inner {
  font-size: size(20) !important;
}

/* 平板尺寸 */
@media only screen and (min-device-width: 768px) and (max-device-width: 1024px) {
  .order-title {
    font-size: 32px;
  }

  .order-subtitle {
    font-size: 16px;
  }

  .order {
    width: 920px;
    margin: 0 auto;
  }
}

/* 螢幕尺寸標準 */
/* 手機尺寸 */
@media only screen and (max-width: 767px) {
  .order-bg {
    // background-image: $order_bg_image_m;
    /*background-attachment: initial;
    background-size: cover;*/
    height: auto;
    padding-top: 40px;
    margin: 0;
    // position: relative;
    z-index: 2;

    > img {
      display: block;
    }
    .order-title {
      padding-top: 10px;
      padding-bottom: 5px;
      font-size: calc(100vw * 25 / 375);
      letter-spacing: 4px;
    }

    .order-subtitle {
      font-size: sizem(15);
      margin-bottom: 0;
    }

    .form-hint {
      font-size: sizem(16);
    }
    .order {
      width: 90% !important;
      margin: 0 auto;
      padding: 0;
    }

    .form {
      flex-direction: column;
    }

    .group {
      width: 100%;
      height: auto !important;
      margin-bottom: 0px !important;
      border: none !important;
      &:nth-child(1) {
        padding: 0;
      }
    }

    .row {
      margin-bottom: 12px !important;

      &.house {
        margin-top: 20px;
      }
      label {
        width: 30% !important;
      }
    }

    .control {
      margin-top: 10px;
      margin-bottom: 10px;
    }

    .control-desc {
      font-size: sizem(15);
    }
  }
}
</style>
