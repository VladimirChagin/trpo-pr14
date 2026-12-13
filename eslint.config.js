import vue from 'eslint-plugin-vue'

export default [
  { ignores: ['dist/**'] },
  ...vue.configs['flat/essential'],
  { rules: { 'no-unused-vars': 'error', 'no-unreachable': 'error', 'no-duplicate-imports': 'error' } }
]
