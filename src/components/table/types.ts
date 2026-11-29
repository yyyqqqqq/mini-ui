export type TableColumn = {
  /** 对应数据里的字段名 */
  key: string
  /** 表头文字 */
  title: string
  /** 列宽，如 '120px'、'20%' */
  width?: string
  /** 对齐方式 */
  align?: 'left' | 'center' | 'right'
  /** 这一列是否可排序 */
  sortable?: boolean
}

export type TableProps = {
  /** 列定义 */
  columns: TableColumn[]
  /** 数据行 */
  data: Record<string, any>[]
}
