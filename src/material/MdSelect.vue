<template>
  <div class="md-select md-menu" :class="{ 'md-disabled': disabled }" ref="root">
    <input
      class="md-input md-select-value"
      :value="selectedLabel"
      readonly
      :disabled="disabled"
      @focus="open"
      @click="open"
      @keydown.down.prevent="open"
      @keydown.enter.prevent="open"
      @keydown.space.prevent="open"
    >
    <i class="md-icon md-icon-image md-theme-default" @click="open">
      <svg height="24" viewBox="0 0 24 24" width="24" xmlns="http://www.w3.org/2000/svg">
        <path d="M7 10l5 5 5-5z" />
        <path d="M0 0h24v24H0z" fill="none" />
      </svg>
    </i>
    <div
      v-if="opened"
      class="md-menu-content md-select-menu md-theme-default md-menu-content-bottom-start"
      :style="menuStyle"
    >
      <div class="md-menu-content-container md-scrollbar md-theme-default">
        <ul class="md-list md-theme-default">
          <slot />
        </ul>
      </div>
    </div>
  </div>
</template>

<script>
export default {
  name: 'MdSelect',
  provide () {
    return {
      MdSelect: this.selectApi
    }
  },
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
    disabled: Boolean
  },
  emits: ['update:modelValue'],
  data () {
    return {
      opened: false,
      options: [],
      menuStyle: {},
      selectApi: {
        value: this.modelValue,
        register: (option) => {
          this.options.push(option)
        },
        unregister: (option) => {
          this.options = this.options.filter((item) => item !== option)
        },
        select: (value) => {
          this.$emit('update:modelValue', value)
          this.close()
        }
      }
    }
  },
  computed: {
    selectedLabel () {
      const match = this.options.find((option) => option.value === this.modelValue)
      return match ? match.label : ''
    }
  },
  watch: {
    modelValue: {
      immediate: true,
      handler (value) {
        this.selectApi.value = value
        this.MdField && this.MdField.setValue(value)
      }
    },
    disabled: {
      immediate: true,
      handler (value) {
        this.MdField && this.MdField.setDisabled(value)
      }
    }
  },
  mounted () {
    this.MdField && this.MdField.setSelect(true)
    document.addEventListener('click', this.onDocumentClick)
  },
  beforeUnmount () {
    document.removeEventListener('click', this.onDocumentClick)
  },
  methods: {
    open () {
      if (this.disabled) {
        return
      }
      this.opened = true
      this.MdField && this.MdField.setFocused(true)
      this.$nextTick(() => {
        const rect = this.$refs.root.getBoundingClientRect()
        this.menuStyle = {
          position: 'fixed',
          top: `${rect.bottom}px`,
          left: `${rect.left}px`,
          minWidth: `${rect.width}px`,
          zIndex: 20
        }
      })
    },
    close () {
      this.opened = false
      this.MdField && this.MdField.setFocused(false)
    },
    onDocumentClick (event) {
      if (!this.$refs.root.contains(event.target)) {
        this.close()
      }
    }
  }
}
</script>
