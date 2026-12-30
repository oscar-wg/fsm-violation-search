<template>
  <div class="md-field md-theme-default" :class="fieldClasses">
    <slot />
    <span v-if="hasCounter" class="md-count">{{ valueLength }} / {{ maxlength }}</span>
  </div>
</template>

<script>
export default {
  name: 'MdField',
  provide () {
    return {
      MdField: this.fieldState
    }
  },
  data () {
    return {
      fieldState: {
        value: null,
        focused: false,
        disabled: false,
        maxlength: null,
        select: false,
        setValue: (value) => {
          this.fieldState.value = value
        },
        setFocused: (focused) => {
          this.fieldState.focused = focused
        },
        setDisabled: (disabled) => {
          this.fieldState.disabled = disabled
        },
        setMaxlength: (maxlength) => {
          this.fieldState.maxlength = maxlength
        },
        setSelect: (select) => {
          this.fieldState.select = select
        }
      }
    }
  },
  computed: {
    hasValue () {
      return this.fieldState.value !== null && this.fieldState.value !== undefined && String(this.fieldState.value).length > 0
    },
    valueLength () {
      return this.hasValue ? String(this.fieldState.value).length : 0
    },
    maxlength () {
      return this.fieldState.maxlength
    },
    hasCounter () {
      return Boolean(this.fieldState.maxlength)
    },
    fieldClasses () {
      return {
        'md-focused': this.fieldState.focused,
        'md-disabled': this.fieldState.disabled,
        'md-has-value': this.hasValue,
        'md-has-select': this.fieldState.select
      }
    }
  }
}
</script>
