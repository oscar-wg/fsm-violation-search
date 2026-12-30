<template>
  <page-container centered :title="$t('pages.about.title')">
    <section class="page-container-section">

      <header class="home-header">
        <div class="home-logo">
          <logo-vue-material animated />
        </div>
        <div class="home-call">
          <h1 class="home-name">iJerky</h1>
          <span class="md-body-1">
            澳門交通違例查詢 APP，利用爬蟲技術實現<br>
            實時罰款資料查詢。
          </span>
        </div>
      </header>

      <div class="md-layout md-gutter md-alignment-top-left">

        <div class="md-layout-item md-xsmall-size-100">
          <md-card class="md-primary" md-theme="nuxt" md-with-hover @click="openLink('https://github.com/Oscar-Wg/fsm-violation-search')">
            <md-ripple>
              <md-card-header>
                <md-card-header-text>
                  <div class="md-title">Universal App with Vue.js</div>
                  <div class="md-subhead">Styling with vue-material</div>
                </md-card-header-text>

                <md-card-media>
                  <img src="https://vuejs.org/images/logo.png" alt="vue.js">
                </md-card-media>
              </md-card-header>

              <md-card-content>
                An open source app build with Node.js, getting data from government by build in crawler.
              </md-card-content>
            </md-ripple>
          </md-card>
        </div>

        <div class="md-layout-item md-xsmall-size-100">
          <md-card class="md-primary" md-theme="nuxt" md-with-hover @click="openLink('http://kamfu.net')">
            <md-ripple>
              <md-card-header>
                <md-card-header-text>
                  <div class="md-title">Oscar Wong</div>
                  <div class="md-subhead">Macau Developer</div>
                </md-card-header-text>

                <md-card-media>
                  <img src="https://cdn.shopify.com/s/files/1/1061/1924/products/Yellow_Moon_Emoji_large.png?v=1480481044" alt="oscar icon">
                </md-card-media>
              </md-card-header>

              <md-card-content>
                A creative programmer, keep learning and try something new to make life better.
              </md-card-content>
            </md-ripple>
          </md-card>
        </div>
      </div>

    </section>
  </page-container>
</template>

<script>
import PageContainer from '../components/PageContainer.vue'
import LogoVueMaterial from '../components/LogoVueMaterial.vue'

export default {
  name: 'About',
  components: {
    PageContainer,
    LogoVueMaterial
  },
  methods: {
    openLink (link) {
      window.open(link, '_blank')
    }
  }
}
</script>

<style lang="scss" scoped>
  @import "../styles/vue-material/MdAnimation/variables";
  @import "../styles/vue-material/MdLayout/mixins";
  @import "../styles/vue-material/theme/engine";
  @import "../styles/vue-material/theme/engine";

  .home-header {
    text-align: center;
  }

  :deep(.md-card.md-primary) {
    background: #fff !important;
    color: rgba(0, 0, 0, 0.87) !important;
  }

  :deep(.md-card-media img) {
    width: 100%;
    height: 100%;
    object-fit: contain;
  }

  .home-logo {
    max-width: 200px;
    display: inline-flex;
    justify-content: center;
    align-items: center;
    position: relative;
  }

  .logo-vue-material {
    width: 100%;
  }

  .home-call {
    margin-top: 24px;
    flex: 0 0 50%;
    font-size: 18px;
    line-height: 1.6em;
  }

  .home-name {
    margin: 0;
    font-size: 50px;
    font-weight: 500;
    line-height: 1em;

    @include md-layout-xsmall {
      font-size: 36px;
    }
  }

  .home-actions {
    margin-top: 24px;
    display: flex;
    justify-content: center;

    .md-button {
      margin-left: 0;
    }
  }

  @include md-register-theme("nuxt", (
    primary: #46A37A
  ));

  .home-ecosystem {
    width: calc(100% + 32px);
    background: #f5f5f5;

    .md-layout-item {
      @include md-layout-small {
        margin-top: 16px;
      }
    }

    .md-card {
      + .md-card {
        margin-top: 24px;
      }

      &.flying {
        p {
          margin-right: 15%;
        }

        .ecosystem-logo {
          width: 100px;
          padding: 16px;
          position: absolute;
          right: -20px;
          bottom: -20px;
          z-index: 0;
          overflow: hidden;
          opacity: .38;
          background-color: rgba(#000, .26);
          border-radius: 50%;
        }
      }
    }
  }
</style>
