const fs = require('fs')
const path = require('path')

const COMPONENTS_DIR = path.join(__dirname, '..', 'src', 'components')
const AGG_FILE = path.join(COMPONENTS_DIR, 'index.ts')

const dirs = fs
  .readdirSync(COMPONENTS_DIR)
  .filter((name) => fs.statSync(path.join(COMPONENTS_DIR, name)).isDirectory())
  .sort()

const problems = []

if (!fs.existsSync(AGG_FILE)) {
  problems.push('缺少 src/components/index.ts')
} else {
  const agg = fs.readFileSync(AGG_FILE, 'utf8')
  dirs.forEach((dir) => {
    if (!agg.includes(`'./${dir}'`)) {
      problems.push(`components/index.ts 缺少: export * from './${dir}'`)
    }
  })
}

dirs.forEach((dir) => {
  const idx = path.join(COMPONENTS_DIR, dir, 'index.ts')
  if (!fs.existsSync(idx)) {
    problems.push(`${dir}/ 缺少 index.ts`)
    return
  }
  const content = fs.readFileSync(idx, 'utf8').trim()
  if (!content) {
    problems.push(`${dir}/index.ts 是空文件`)
    return
  }
  if (!content.includes('export')) {
    problems.push(`${dir}/index.ts 里没有任何 export`)
  }
})

if (problems.length === 0) {
  console.log(`导出链完整，共 ${dirs.length} 个组件: ${dirs.join(', ')}`)
} else {
  console.log(`发现 ${problems.length} 个问题:\n`)
  problems.forEach((p) => console.log('  - ' + p))
  process.exit(1)
}
