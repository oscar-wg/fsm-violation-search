<template>
  <button
    class="md-button md-theme-default"
    :class="{ 'md-focused': false }"
    :type="type"
    :disabled="disabled"
    @click="$emit('click', $event)"
  >
    <div class="md-ripple">
      <div class="md-button-content">
        <slot />
      </div>
    </div>
  </button>
</template>

<script>
export default {
  name: 'MdButton',
  emits: ['click'],
  props: {
    type: {
      type: String,
      default: 'button'
    },
    disabled: Boolean
  }
}
</script>
