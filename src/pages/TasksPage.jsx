import { useState, useEffect, useCallback } from 'react'
import { Typography, Button, Spin, message, Card, Space } from 'antd'
import { ReloadOutlined, ClearOutlined } from '@ant-design/icons'
import { toast } from 'react-toastify'
import SearchBar from '../components/SearchBar'
import TaskForm from '../components/TaskForm'
import TaskList from '../components/TaskList'
import { useTasks } from '../hooks/useTasks'

const { Title } = Typography

const TasksPage = () => {
  const { tasks, loading, addTask, updateTask, deleteTask, clearCompleted, searchTasks, refreshTasks } = useTasks()
  const [searchKeyword, setSearchKeyword] = useState('')
  const [isSearching, setIsSearching] = useState(false)

  const handleDebouncedSearch = useCallback(() => {
    const debounce = setTimeout(() => {
      searchTasks(searchKeyword)
      setIsSearching(false)
    }, 300)
    return () => clearTimeout(debounce)
  }, [searchKeyword, searchTasks])

  useEffect(() => {
    return handleDebouncedSearch()
  }, [handleDebouncedSearch])

  const handleSearch = (keyword) => {
    setIsSearching(true)
    setSearchKeyword(keyword)
  }

  const handleAdd = async (title) => {
    try {
      await addTask(title)
      toast.success('任务创建成功')
      if (searchKeyword) {
        setSearchKeyword('')
      }
    } catch {
      message.error('创建失败')
    }
  }

  const handleToggle = async (id, completed) => {
    try {
      await updateTask(id, { completed })
      toast.success(completed ? '任务已标记完成' : '任务已标记未完成')
    } catch {
      message.error('更新失败')
    }
  }

  const handleUpdate = async (id, updates) => {
    try {
      await updateTask(id, updates)
      toast.success('任务更新成功')
    } catch {
      message.error('更新失败')
    }
  }

  const handleDelete = async (id) => {
    try {
      await deleteTask(id)
      toast.success('任务删除成功')
    } catch {
      message.error('删除失败')
    }
  }

  const handleClearCompleted = async () => {
    const completedCount = tasks.filter((t) => t.completed).length
    if (completedCount === 0) {
      message.info('没有已完成的任务')
      return
    }
    if (window.confirm(`确定要清除 ${completedCount} 个已完成的任务吗？`)) {
      try {
        const count = await clearCompleted()
        toast.success(`已清除 ${count} 个已完成任务`)
      } catch {
        message.error('清除失败')
      }
    }
  }

  const handleRefresh = () => {
    refreshTasks()
    setSearchKeyword('')
    message.success('任务列表已刷新')
  }

  const showEmptyState = !loading && tasks.length === 0
  const hasCompletedTasks = tasks.some((t) => t.completed)

  return (
    <div style={{ padding: 24, maxWidth: 800, margin: '0 auto' }}>
      <Card
        style={{ marginBottom: 24 }}
        title={
          <Title level={2} style={{ margin: 0 }}>
            任务管理
          </Title>
        }
        extra={[
          <Space key="buttons">
            <Button
              icon={<ClearOutlined />}
              onClick={handleClearCompleted}
              disabled={!hasCompletedTasks || loading}
            >
              Clear completed
            </Button>
            <Button
              icon={<ReloadOutlined />}
              onClick={handleRefresh}
              loading={loading}
            >
              刷新
            </Button>
          </Space>,
        ]}
      >
        <SearchBar value={searchKeyword} onChange={handleSearch} />
        <TaskForm onSubmit={handleAdd} />
      </Card>

      {loading || isSearching ? (
        <div style={{ textAlign: 'center', padding: 40 }}>
          <Spin size="large" />
        </div>
      ) : showEmptyState ? (
        <Card
          style={{
            textAlign: 'center',
            padding: '40px',
            backgroundColor: '#fafafa',
          }}
        >
          {searchKeyword ? (
            <p style={{ fontSize: '16px', color: '#999' }}>No tasks match your search.</p>
          ) : (
            <p style={{ fontSize: '16px', color: '#999' }}>No tasks yet. Add one above.</p>
          )}
        </Card>
      ) : (
        <Card>
          <TaskList
            tasks={tasks}
            onToggle={handleToggle}
            onUpdate={handleUpdate}
            onDelete={handleDelete}
          />
        </Card>
      )}
    </div>
  )
}

export default TasksPage
