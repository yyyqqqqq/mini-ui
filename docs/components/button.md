# Button 按钮

按钮用于触发一个操作，比如提交表单、打开弹窗。

## 基础用法

<Button>默认按钮</Button>
<Button type="primary">主要按钮</Button>
<Button type="danger">危险按钮</Button>
<Button type="text">文字按钮</Button>

```vue
<Button>默认按钮</Button>
<Button type="primary">主要按钮</Button>
<Button type="danger">危险按钮</Button>
<Button type="text">文字按钮</Button>
```

## 禁用状态

<Button disabled>默认按钮</Button>
<Button type="primary" disabled>主要按钮</Button>

```vue
<Button disabled>默认按钮</Button>
<Button type="primary" disabled>主要按钮</Button>
```

## 加载中

<Button type="primary" loading>加载中</Button>
<Button loading>加载中</Button>

```vue
<Button type="primary" loading>加载中</Button>
<Button loading>加载中</Button>
```

## 不同尺寸

<Button size="small">小按钮</Button>
<Button>默认</Button>
<Button size="large">大按钮</Button>

```vue
<Button size="small">小按钮</Button>
<Button>默认</Button>
<Button size="large">大按钮</Button>
```

## API

### Props

| 属性 | 说明 | 类型 | 默认值 |
| --- | --- | --- | --- |
| type | 按钮类型 | `'default' \| 'primary' \| 'danger' \| 'text'` | `'default'` |
| size | 按钮尺寸 | `'small' \| 'medium' \| 'large'` | `'medium'` |
| disabled | 是否禁用 | `boolean` | `false` |
| loading | 是否加载中 | `boolean` | `false` |

### Events

| 事件名 | 说明 | 参数 |
| --- | --- | --- |
| click | 点击按钮时触发 | `(e: MouseEvent)` |
