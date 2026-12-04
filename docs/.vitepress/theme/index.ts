import DefaultTheme from 'vitepress/theme'
import './custom.css'
import {
  Button,
  Input,
  Tag,
  Switch,
  Modal,
  Tabs,
  TabPane,
  Select,
  Table,
  Form,
  FormItem,
  toast,
} from '../../../src/index'

export default {
  extends: DefaultTheme,
  enhanceApp({ app }: { app: any }) {
    app.component('Button', Button)
    app.component('Input', Input)
    app.component('Tag', Tag)
    app.component('Switch', Switch)
    app.component('Modal', Modal)
    app.component('Tabs', Tabs)
    app.component('TabPane', TabPane)
    app.component('Select', Select)
    app.component('Table', Table)
    app.component('Form', Form)
    app.component('FormItem', FormItem)

    // toast 是函数式的，挂到全局属性上方便在页面里调用
    app.config.globalProperties.$toast = toast
  },
}
