<template>
  <div class="md-progress-bar md-theme-default" :class="{ 'md-indeterminate': mdMode === 'indeterminate' }">
    <div class="md-progress-bar-track" />
    <div class="md-progress-bar-fill" />
    <div class="md-progress-bar-buffer" />
  </div>
</template>

<script>
export default {
  name: 'MdProgressBar',
  props: {
    mdMode: {
      type: String,
      default: 'determinate'
    }
  }
}
</script>
