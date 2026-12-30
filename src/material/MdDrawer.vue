<template>
  <div
    class="md-drawer md-theme-default md-left md-temporary"
    :class="{ 'md-active': mdActive, 'md-fixed': mdFixed }"
  >
    <slot />
  </div>
  <Teleport to="body">
    <div v-if="mdActive" class="md-overlay" @click="close" />
  </Teleport>
</template>

<script>
export default {
  name: 'MdDrawer',
  props: {
    mdActive: Boolean,
    mdFixed: Boolean
  },
  emits: ['update:mdActive', 'md-closed'],
  watch: {
    mdActive (visible) {
      if (!visible) {
        this.$emit('md-closed')
      }
    }
  },
  methods: {
    close () {
      this.$emit('update:mdActive', false)
    }
  }
}
</script>
