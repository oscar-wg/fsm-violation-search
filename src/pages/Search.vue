<template>
  <page-container centered :title="$t('pages.search.title')">
    <section class="page-container-section">
      <form novalidate class="md-layout" @submit.prevent="validateForm">
        <div class="md-layout-item md-size-25 md-small-hide">
        </div>
        <div class="md-layout-item md-size-50 md-small-size-100">
          <span class="md-caption">
            *查詢資料從澳門交通局網站即時獲取<br>
            *本站純粹學術研究，不會保存任何資料
          </span>
          <md-card>
            <md-card-header>
              <div class="md-title">查詢</div>
            </md-card-header>
            <md-card-content>
              <div class="md-layout md-gutter">
                <div class="md-layout-item md-small-size-100">
                  <md-field :class="getValidationClass('plateNumber')">
                    <label for="plate-number">車牌號碼</label>
                    <md-input pattern="[A-Za-z0-9]*" name="plate-number" id="plate-number" autocomplete="given-name" v-model="form.plateNumber" :disabled="sending" />
                    <span class="md-error" v-if="!form.plateNumber">Plate number is required</span>
                    <span class="md-error" v-else-if="form.plateNumber.length < 4 || form.plateNumber.length > 10">Invalid length</span>
                  </md-field>
                </div>

                <div class="md-layout-item md-small-size-100">
                  <md-field :class="getValidationClass('vin')">
                    <label for="vin">汽車識別代碼</label>
                    <md-input type="text" pattern="[0-9]*" data-numeric-input name="vin" id="vin" v-model="form.vin" :disabled="sending" :maxlength="4"/>
                    <span class="md-error" v-if="!form.vin">VIN is required</span>
                    <span class="md-error" v-else-if="form.vin.length < 4 || form.vin.length > 4">Invalid length</span>
                  </md-field>
                </div>
              </div>

              <div class="md-layout md-gutter">
                <div class="md-layout-item md-small-size-100">
                  <md-field :class="getValidationClass('category')">
                    <label for="category">車輛類型</label>
                    <md-select name="category" id="category" v-model="form.category" md-dense :disabled="sending">
                      <md-option value="C">摩托車</md-option>
                      <md-option value="L">汽車</md-option>
                    </md-select>
                    <span class="md-error">Category is required</span>
                  </md-field>
                </div>
              </div>
            </md-card-content>

            <md-progress-bar md-mode="indeterminate" v-if="sending" />

            <md-card-actions>
              <md-button type="button" class="md-primary" v-if="jerkys.length > 0" @click="openLink('https://www.fsm.gov.mo/webticket/tq_c.aspx')">前往交局網站</md-button>
              <md-button type="submit" class="md-primary" :disabled="sending">查詢</md-button>
            </md-card-actions>
          </md-card>

          <md-snackbar v-model:md-active="result.notify">{{ result.msg }}</md-snackbar>
        </div>
      </form>
      <div class="md-layout md-gutter jerky-result md-alignment-top-center">
        <div v-for="(j, index) in jerkys" :key="index" class="md-layout-item md-size-30 md-medium-size-45 md-small-size-100">
          <md-card class="jerky-card md-primary">
            <md-card-header>
              <md-card-header-text>
                <div class="md-title">交通違例通知</div>
                <div class="md-subhead">控訴書編號: {{ j.accusation_no }}</div>
              </md-card-header-text>
              <md-card-media>
                <img :src="qrCodePath" alt="qrcode">
              </md-card-media>
            </md-card-header>
            <md-card-content class="md-layout jerky-card-detail">
              <div class="jerky-card-date md-layout-item md-size-50"><span>檢控日期</span><br>{{ j.datetime.substring(0, 4) }} / {{ j.datetime.substring(5, 7) }} / {{ j.datetime.substring(8, 10) }}</div>
              <div class="jerky-card-time md-layout-item md-size-25"><span>時間</span><br>{{ j.datetime.substring(11, 13) }}:{{ j.datetime.substring(14, 16) }}</div>
              <div class="jerky-card-fine md-layout-item md-size-25"><span>罰款</span><br>${{ j.fine }}</div>
              <div class="jerky-card-place md-layout-item md-size-100"><span>地點</span><br>{{ j.place }}</div>
              <div class="jerky-card-clause md-layout-item md-size-100"><span>違規行為</span><br>{{ j.penalty_clause_detail }}</div>
            </md-card-content>
          </md-card>
        </div>
      </div>
    </section>
  </page-container>
</template>

<script>
import { getCookie, setCookie } from '../util/util'
import qrCodeImage from '../assets/qrcode.jpg'
import PageContainer from '../components/PageContainer.vue'

export default {
  name: 'Search',
  components: {
    PageContainer
  },
  data: () => ({
    // apiDomain: 'http://localhost:9002',
    apiDomain: '/api/iJerky',
    form: {
      plateNumber: null,
      vin: null,
      category: null
    },
    jerkys: [],
    result: {
      notify: false,
      msg: ''
    },
    sending: false,
    submitted: false
  }),
  created () {
    this.form.plateNumber = getCookie('plate_number') !== null ? getCookie('plate_number') : ''
    this.form.vin = getCookie('vin') !== null ? getCookie('vin') : ''
    this.form.category = getCookie('category') !== null ? getCookie('category') : ''
  },
  methods: {
    openLink (link) {
      window.open(link, '_blank')
    },
    getValidationClass (fieldName) {
      return {
        'md-invalid': this.submitted && !this.isFieldValid(fieldName)
      }
    },
    isFieldValid (fieldName) {
      const value = this.form[fieldName] || ''
      if (fieldName === 'plateNumber') {
        return value.length >= 4 && value.length <= 10
      }
      if (fieldName === 'vin') {
        return value.length === 4
      }
      return Boolean(value)
    },
    isFormValid () {
      return this.isFieldValid('plateNumber') && this.isFieldValid('vin') && this.isFieldValid('category')
    },
    search () {
      this.sending = true
      this.result.notify = false
      this.jerkys = []
      setCookie('plate_number', this.form.plateNumber, 90)
      setCookie('vin', this.form.vin, 90)
      setCookie('category', this.form.category, 90)

      let vm = this

      this.$http.get(this.apiDomain + '/jerkySearch', {
        params: {
          plate_number: this.form.plateNumber,
          vin: this.form.vin,
          category: this.form.category
        }
      })
        .then(function (response) {
          if (response.data.status === false || (response.data.result && response.data.result.crawlerStatus === false)) {
            vm.result.msg = (response.data.result && response.data.result.msg) || '查詢失敗，請稍候重試。'
          } else {
            vm.jerkys = response.data.result.jerkys
            if (vm.jerkys.length > 0) {
              vm.result.msg = '你有' + vm.jerkys.length + '張未繳費牛肉乾!'
            } else {
              vm.result.msg = '恭喜你! 目前找不到未繳費的牛肉乾~'
            }
          }
          vm.result.notify = true
        })
        .catch(function (error) {
          vm.result.msg = (error.response && error.response.statusText) || '查詢失敗，請稍候重試。'
          vm.result.notify = true
        })
        .finally(function () {
          vm.sending = false
        })
    },
    validateForm () {
      this.submitted = true
      if (this.isFormValid()) {
        this.search()
      }
    }
  },
  computed: {
    qrCodePath () {
      return qrCodeImage
    }
  }
}
</script>

<style lang="scss" scoped>
  .md-layout-item.md-size-3 {
    min-width: 3.33%;
    max-width: 3.33%;
    flex: 0 1 3.33%;
  }

  .jerky-result {
    margin-top: 15px;
  }
  .jerky-card {
    margin-bottom: 15px;
    background-color: #36568c !important;
  }
  .jerky-card .md-subhead {
    background: #ef4f4f;
    color: #fff;
    opacity: 1;
    padding: 5px;
  }
  .jerky-card .md-title {
    letter-spacing: 5px;
    margin-bottom: 9px;
  }
  .jerky-card .jerky-card-detail > div {
    background: white;
    color: black;
    padding: 5px;
  }
  .jerky-card .jerky-card-detail .jerky-card-date,
  .jerky-card .jerky-card-detail .jerky-card-time {
    border-right: 5px solid #36568c;
  }
  .jerky-card .jerky-card-detail .jerky-card-place,
  .jerky-card .jerky-card-detail .jerky-card-clause{
    border-top: 5px solid #36568c;
  }
  .jerky-card .jerky-card-detail > div > span {
    font-size: 12px;
  }
  @media (max-width: 1903px) {
    .jerky-result.md-layout.md-gutter>.md-layout-item {
      padding-right: 6px;
      padding-left: 6px;
    }
  }
</style>
