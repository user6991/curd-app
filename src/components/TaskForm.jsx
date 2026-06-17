import { Form, Input, Button, message } from 'antd'
import { PlusOutlined } from '@ant-design/icons'

const TaskForm = ({ onSubmit }) => {
  const [form] = Form.useForm()

  const handleSubmit = async (values) => {
    try {
      await onSubmit(values.title)
      form.resetFields()
    } catch {
      message.error('提交失败')
    }
  }

  return (
    <Form
      form={form}
      onFinish={handleSubmit}
      layout="inline"
      style={{ marginBottom: 24 }}
    >
      <Form.Item
        name="title"
        rules={[
          { required: true, message: '标题不能为空' },
          { max: 100, message: '标题长度不能超过100个字符' },
        ]}
      >
        <Input placeholder="输入任务标题..." style={{ width: 300 }} />
      </Form.Item>
      <Form.Item>
        <Button type="primary" htmlType="submit" icon={<PlusOutlined />}>
          添加任务
        </Button>
      </Form.Item>
    </Form>
  )
}

export default TaskForm
