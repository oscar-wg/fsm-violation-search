<template>
  <div class="md-card md-theme-default" :class="{ 'md-with-hover': mdWithHover }">
    <slot />
  </div>
</template>

<script>
export default {
  name: 'MdCard',
  props: {
    mdWithHover: Boolean
  }
}
</script>
