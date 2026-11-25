export interface TabsPane {  //Tabs内部维护的标签信息
  name: string
  label: string
  disabled?: boolean
}

export interface TabPaneProps { // TabPane 的 props
  name: string
  label: string
  disabled?: boolean
}
