<script setup lang="ts">
import { Button, Input, Tag, Switch, Modal, Tabs, TabPane, toast, Select, Table, Form, FormItem} from '../src/index'
import { ref, reactive } from 'vue'
const name = ref('')
const maxlength = 10
const tags = ref(['Vue3', 'TypeScript', 'Vite'])
// const isOpen = ref(false)
const switchA = ref(false)
const switchB = ref(true)
const showModal = ref(false)
const form = reactive({ username: '', email: '', password: '' })
const errors = reactive({ username: '', password: '' })
function removeTag(index: number) {
  tags.value.splice(index, 1)
}
function validate() {
  errors.username = form.username.trim() ? '' : '请输入用户名'
  errors.password = form.password ? '' : '请输入密码'
  return !errors.username && !errors.password
}
const submitting = ref(false)
async function handleSubmit() {
  if (!validate()) return
  if (submitting.value) return
  submitting.value = true
  try {
    const res = await fetch('https://jsonplaceholder.typicode.com/posts', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(form),
    })
    if (!res.ok) throw new Error(`HTTP ${res.status}`)
    const data = await res.json()
    console.log('服务端返回：', data)
    showModal.value = false
  } catch (err) {
    console.error('提交失败：', err)
  } finally {
    submitting.value = false
  }
}
const selectValue = ref<string | number>()
const selectOptions = [
  { label: '选项一', value: 'a' },
  { label: '选项二', value: 'b' },
  { label: '选项三（禁用）', value: 'c', disabled: true },
]
const tableColumns = [
  { key: 'name', title: '姓名', sortable: true },
  { key: 'age', title: '年龄', align: 'center' as const, sortable: true },
  { key: 'address', title: '地址' },
  { key: 'status', title: '状态', slot: 'statusCell' },
]
const tableData = [
  { name: '张三', age: 28, address: '北京', status: 1 },
  { name: '李四', age: 32, address: '太原', status: 0 },
  { name: '王五', age: 25, address: '上海', status: 1 },
]


const formRef = ref()

async function onFormSubmit() {
  const ok = await formRef.value?.validate()
  if (!ok) return
  toast.success('提交成功')
}
const rules = {
  username: [{ required: true, message: '请输入用户名' }],
  password: [
    { required: true, message: '请输入密码' },
    { validator: (v: string) => v.length >= 6, message: '密码至少 6 位' },
  ],
}

</script>

<template>
  <div class="page">
    <h1>Mini UI</h1>
    <h2>Button 类型</h2>
    <div class="row">
      <Button>默认</Button>
      <Button type="primary">主要</Button>
      <Button type="danger">危险</Button>
      <Button type="text">文字</Button>
    </div>
    <h2>Button 尺寸</h2>
    <div class="row">
      <Button size="small" type="primary">小</Button>
      <Button type="primary">中</Button>
      <Button size="large" type="primary">大</Button>
    </div>
    <h2>Button 禁用</h2>
    <div class="row">
      <Button disabled>禁用</Button>
      <Button type="primary" disabled>禁用的主要</Button>
    </div>
    <h2>Input 类型</h2>
    <div class="input-demo">
      <Input v-model="name" placeholder="请输入内容" clearable :maxlength="maxlength" />
      <span class="input-count">{{ name.length }}/{{ maxlength }}</span>
    </div>
    <h2>Tag 类型</h2>
    <div class="row">
      <!-- <Tag>默认</Tag>
      <Tag type="primary">主要</Tag>
      <Tag type="success" size="small">成功</Tag>
      <Tag type="warning" size="large">警告</Tag> -->
      <Tag>默认</Tag>
      <Tag type="primary">主要</Tag>
      <Tag type="success">成功</Tag>
      <Tag type="warning">警告</Tag>
    </div>
    <h2>Tag 尺寸</h2>
    <div class="row">
      <Tag size="small">小</Tag>
      <Tag>中</Tag>
      <Tag size="large">大</Tag>
    </div>
    <h2>Tag 可关闭</h2>
    <div class="row">
      <Tag v-for="(tag, index) in tags" :key="tag" type="primary" closable @close="removeTag(index)">
        {{ tag }}
      </Tag>
    </div>
    <h2>Switch 基础</h2>
    <div class="row">
      <Switch v-model="switchA" />
      <span class="input-count">{{ switchA }}</span>
    </div>
    <h2>Switch 状态</h2>
    <div class="row">
      <Switch v-model="switchB" size="small" />
      <Switch :model-value="true" disabled />
    </div>
    <h2>Modal 表单</h2>
    <div class="row">
      <Button @click="showModal = true">新建用户</Button>
    </div>
    <Modal v-model="showModal" title="新建用户">
      <div style="display: flex; flex-direction: column; gap: 12px">
        <div class="form-item">
          <label class="form-label">用户名 <span class="required">*</span></label>
          <Input v-model="form.username" placeholder="请输入用户名" />
          <p v-if="errors.username" class="form-error">{{ errors.username }}</p>
        </div>

        <div class="form-item">
          <label class="form-label">邮箱</label>
          <Input v-model="form.email" placeholder="请输入邮箱" />
        </div>

        <div class="form-item">
          <label class="form-label">密码 <span class="required">*</span></label>
          <Input v-model="form.password" type="password" placeholder="请输入密码" />
          <p v-if="errors.password" class="form-error">{{ errors.password }}</p>
        </div>
      </div>

      <template #footer>
        <Button @click="showModal = false">取消</Button>
        <Button type="primary" :loading="submitting" @click="handleSubmit">
          {{ submitting ? '提交中' : '提交' }}
        </Button>
      </template>
    </Modal>
    <h2>Tabs</h2>
    <Tabs>
      <TabPane name="a" label="标签一">这是标签一的内容</TabPane>
      <TabPane name="b" label="标签二">这是标签二的内容</TabPane>
      <TabPane name="c" label="标签三" disabled>禁用的标签</TabPane>
    </Tabs>
    <h2>Toast 函数调用</h2>
    <div class="row">
      <Button @click="toast.success('保存成功')">成功</Button>
      <Button @click="toast.error('网络错误')">错误</Button>
      <Button @click="toast.warning('操作有风险')">警告</Button>
      <Button @click="toast.info('这是一条提示')">信息</Button>
    </div>
    <h2>Select</h2>
    <div class="row">
      <Select v-model="selectValue" :options="selectOptions" placeholder="请选择" />
      <Select :model-value="'a'" :options="selectOptions" disabled />
      <span class="input-count">当前值：{{ selectValue ?? '未选择' }}</span>
    </div>

    <h2>Table</h2>
    <Table :columns="tableColumns" :data="tableData">
      <template #statusCell="{ row }">
        <Tag :type="row.status === 1 ? 'success' : 'default'">
          {{ row.status === 1 ? '在线' : '离线' }}
        </Tag>
      </template>
    </Table>

    <h2>Form</h2>
    <Form ref="formRef" :model="form" :rules="rules" label-width="80px">
      <FormItem label="用户名" prop="username">
        <Input v-model="form.username" placeholder="请输入用户名" />
      </FormItem>
      <FormItem label="密码" prop="password">
        <Input v-model="form.password" type="password" placeholder="请输入密码" />
      </FormItem>
      <Button type="primary" @click="onFormSubmit">提交</Button>
    </Form>



  </div>
</template>

<style>
body {
  margin: 0;
  font-family:
    -apple-system, BlinkMacSystemFont, 'Segoe UI', 'PingFang SC', 'Microsoft YaHei', sans-serif;
}

/* 内容区：固定最大宽度 + 左右自动外边距 = 水平居中 */
.page {
  max-width: 760px;
  margin: 0 auto;
  padding: 48px 24px 80px;
}

.page h1 {
  margin: 0 0 28px;
  font-size: 22px;
  font-weight: 500;
}

.page h2 {
  margin: 32px 0 12px;
  font-size: 13px;
  font-weight: 500;
  color: #6b7280;
}

/* 只有按钮这一层用 flex */
.row {
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  gap: 12px;
}

/* 输入框 + 字数：竖排 */
.input-demo {
  display: flex;
  flex-direction: column;
  gap: 6px;
  width: 320px;
}

/* 字数靠右，小字灰色 */
.input-count {
  align-self: flex-end;
  font-size: 12px;
  line-height: 1;
  color: #9ca3af;
}

.form-item {
  display: flex;
  flex-direction: column;
  gap: 6px;
}

.form-label {
  font-size: 13px;
  color: #374151;
}

.form-label .required {
  margin-left: 2px;
  color: #ef4444;
}

.form-error {
  margin: 0;
  font-size: 12px;
  color: #ef4444;
}
</style>
