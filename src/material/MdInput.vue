<template>
  <input
    class="md-input"
    :value="modelValue"
    :disabled="disabled"
    :maxlength="maxlength"
    v-bind="$attrs"
    @input="onInput"
    @focus="onFocus"
    @blur="onBlur"
  >
</template>

<script>
export default {
  name: 'MdInput',
  inheritAttrs: false,
  inject: {
    MdField: {
      default: null
    }
  },
  props: {
    modelValue: {
      type: [String, Number],
      default: ''
    },
    disabled: Boolean,
    maxlength: {
      type: [String, Number],
      default: null
    }
  },
  emits: ['update:modelValue'],
  watch: {
    modelValue: {
      immediate: true,
      handler (value) {
        this.MdField && this.MdField.setValue(value)
      }
    },
    disabled: {
      immediate: true,
      handler (value) {
        this.MdField && this.MdField.setDisabled(value)
      }
    },
    maxlength: {
      immediate: true,
      handler (value) {
        this.MdField && this.MdField.setMaxlength(value)
      }
    }
  },
  methods: {
    onInput (event) {
      this.$emit('update:modelValue', event.target.value)
    },
    onFocus () {
      this.MdField && this.MdField.setFocused(true)
    },
    onBlur () {
      this.MdField && this.MdField.setFocused(false)
    }
  }
}
</script>
