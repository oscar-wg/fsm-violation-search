<template>
  <i class="md-svg-loader" v-html="html" />
</template>

<script>
export default {
  name: 'MdSvgLoader',
  props: {
    mdSrc: {
      type: String,
      required: true
    }
  },
  emits: ['md-loaded'],
  data: () => ({
    html: ''
  }),
  watch: {
    mdSrc: {
      immediate: true,
      handler () {
        this.loadSvg()
      }
    }
  },
  methods: {
    async loadSvg () {
      const response = await fetch(this.mdSrc)
      this.html = await response.text()
      await this.$nextTick()
      this.$emit('md-loaded')
    }
  }
}
</script>
