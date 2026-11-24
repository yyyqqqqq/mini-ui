export interface InputProps {
placeholder?: string // 占位符
disabled?: boolean // 是否禁用
clearable?: boolean // 是否可清除
maxlength?: number // 最大长度
type?: 'text' | 'password' | 'email' | 'number'
}