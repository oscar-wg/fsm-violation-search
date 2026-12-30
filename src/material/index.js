import MdButton from './MdButton.vue'
import MdCard from './MdCard.vue'
import MdCardActions from './MdCardActions.vue'
import MdCardContent from './MdCardContent.vue'
import MdCardHeader from './MdCardHeader.vue'
import MdCardHeaderText from './MdCardHeaderText.vue'
import MdCardMedia from './MdCardMedia.vue'
import MdContent from './MdContent.vue'
import MdDrawer from './MdDrawer.vue'
import MdField from './MdField.vue'
import MdIcon from './MdIcon.vue'
import MdInput from './MdInput.vue'
import MdLayout from './MdLayout.vue'
import MdLayoutItem from './MdLayoutItem.vue'
import MdOption from './MdOption.vue'
import MdProgressBar from './MdProgressBar.vue'
import MdProgressSpinner from './MdProgressSpinner.vue'
import MdRipple from './MdRipple.vue'
import MdSelect from './MdSelect.vue'
import MdSnackbar from './MdSnackbar.vue'
import MdSvgLoader from './MdSvgLoader.vue'
import MdToolbar from './MdToolbar.vue'

const components = {
  MdButton,
  MdCard,
  MdCardActions,
  MdCardContent,
  MdCardHeader,
  MdCardHeaderText,
  MdCardMedia,
  MdContent,
  MdDrawer,
  MdField,
  MdIcon,
  MdInput,
  MdLayout,
  MdLayoutItem,
  MdOption,
  MdProgressBar,
  MdProgressSpinner,
  MdRipple,
  MdSelect,
  MdSnackbar,
  MdSvgLoader,
  MdToolbar
}

export default {
  install (app) {
    Object.entries(components).forEach(([name, component]) => {
      app.component(name, component)
    })
  }
}
