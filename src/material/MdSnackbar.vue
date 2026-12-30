<template>
  <Teleport to="body">
    <transition name="md-snackbar" appear>
      <div v-if="mdActive" class="md-snackbar md-theme-default md-position-center">
        <div class="md-snackbar-content">
          <slot />
        </div>
      </div>
    </transition>
  </Teleport>
</template>

<script>
export default {
  name: 'MdSnackbar',
  props: {
    mdActive: Boolean,
    mdDuration: {
      type: Number,
      default: 4000
    }
  },
  emits: ['update:mdActive'],
  watch: {
    mdActive (active) {
      window.clearTimeout(this.timer)
      if (active && this.mdDuration !== Infinity) {
        this.timer = window.setTimeout(() => {
          this.$emit('update:mdActive', false)
        }, this.mdDuration)
      }
    }
  },
  beforeUnmount () {
    window.clearTimeout(this.timer)
  }
}
</script>
