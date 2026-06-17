import { useState, useEffect, useRef } from 'react'
import { Checkbox, Input, Button, Tag, Space } from 'antd'
import { EditOutlined, SaveOutlined, CloseOutlined, DeleteOutlined } from '@ant-design/icons'
import { format } from 'date-fns'
import { zhCN } from 'date-fns/locale'

const TaskItem = ({ task, onToggle, onUpdate, onDelete }) => {
  const [isEditing, setIsEditing] = useState(false)
  const [editValue, setEditValue] = useState(task.title)
  const inputRef = useRef(null)

  useEffect(() => {
    if (isEditing && inputRef.current) {
      inputRef.current.focus()
      inputRef.current.select()
    }
  }, [isEditing])

  const handleToggle = () => {
    onToggle(task.id, !task.completed)
  }

  const handleSave = () => {
    if (editValue.trim()) {
      onUpdate(task.id, { title: editValue.trim() })
      setIsEditing(false)
    }
  }

  const handleCancel = () => {
    setEditValue(task.title)
    setIsEditing(false)
  }

  const handleKeyDown = (e) => {
    if (e.key === 'Enter') {
      handleSave()
    } else if (e.key === 'Escape') {
      handleCancel()
    }
  }

  const handleDelete = () => {
    if (window.confirm(`确定要删除任务 "${task.title}" 吗？`)) {
      onDelete(task.id)
    }
  }

  return (
    <div
      className={`task-item ${task.completed ? 'completed' : ''}`}
      style={{
        display: 'flex',
        alignItems: 'center',
        gap: 12,
        padding: '12px 16px',
        borderBottom: '1px solid #f0f0f0',
        transition: 'all 0.2s',
      }}
    >
      <Checkbox checked={task.completed} onChange={handleToggle} />

      {isEditing ? (
        <Input
          ref={inputRef}
          value={editValue}
          onChange={(e) => setEditValue(e.target.value)}
          onKeyDown={handleKeyDown}
          style={{ flex: 1, maxWidth: 300 }}
        />
      ) : (
        <span
          className="task-title"
          style={{
            flex: 1,
            fontSize: 14,
            textDecoration: task.completed ? 'line-through' : 'none',
            color: task.completed ? '#999' : '#333',
          }}
        >
          {task.title}
        </span>
      )}

      <Tag color={task.completed ? 'green' : 'orange'}>
        {task.completed ? '已完成' : '待处理'}
      </Tag>

      <span
        className="task-date"
        style={{ fontSize: 12, color: '#999' }}
      >
        {format(new Date(task.createdAt), 'yyyy-MM-dd HH:mm', { locale: zhCN })}
      </span>

      <Space size="small">
        {isEditing ? (
          <>
            <Button
              type="primary"
              size="small"
              icon={<SaveOutlined />}
              onClick={handleSave}
            >
              保存
            </Button>
            <Button
              size="small"
              icon={<CloseOutlined />}
              onClick={handleCancel}
            >
              取消
            </Button>
          </>
        ) : (
          <Button
            size="small"
            icon={<EditOutlined />}
            onClick={() => {
              setEditValue(task.title)
              setIsEditing(true)
            }}
          >
            编辑
          </Button>
        )}
        <Button
          size="small"
          danger
          icon={<DeleteOutlined />}
          onClick={handleDelete}
        >
          删除
        </Button>
      </Space>
    </div>
  )
}

export default TaskItem
