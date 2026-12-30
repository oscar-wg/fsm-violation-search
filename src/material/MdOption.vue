<template>
  <li
    class="md-list-item md-menu-item md-theme-default"
    :class="{ 'md-selected': isSelected }"
    @click="choose"
  >
    <div class="md-list-item-content">
      <span class="md-list-item-text" ref="text">
        <slot />
      </span>
    </div>
  </li>
</template>

<script>
export default {
  name: 'MdOption',
  inject: ['MdSelect'],
  props: {
    value: {
      type: [String, Number, Boolean],
      required: true
    }
  },
  computed: {
    isSelected () {
      return this.MdSelect.value === this.value
    },
    label () {
      return this.$refs.text ? this.$refs.text.textContent.trim() : ''
    }
  },
  mounted () {
    this.MdSelect.register({
      value: this.value,
      label: this.$el.textContent.trim()
    })
    this.optionRef = this.MdSelect
  },
  beforeUnmount () {
    // Options stay registered for the lifetime of the select.
  },
  methods: {
    choose () {
      this.MdSelect.select(this.value)
    }
  }
}
</script>
