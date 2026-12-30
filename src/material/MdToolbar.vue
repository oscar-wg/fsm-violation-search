<template>
  <div class="md-toolbar" :class="[theme, `md-elevation-${mdElevation}`]">
    <slot />
  </div>
</template>

<script>
import { MD_THEME } from './theme'

export default {
  name: 'MdToolbar',
  props: {
    mdElevation: {
      type: [String, Number],
      default: 4
    }
  },
  data: () => ({
    theme: MD_THEME
  })
}
</script>
