import { Input } from 'antd'
import { SearchOutlined } from '@ant-design/icons'

const SearchBar = ({ value, onChange }) => {
  return (
    <Input
      placeholder="搜索任务..."
      prefix={<SearchOutlined />}
      value={value}
      onChange={(e) => onChange(e.target.value)}
      style={{ width: 300, marginBottom: 16 }}
    />
  )
}

export default SearchBar
