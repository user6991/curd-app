import { useEffect, useCallback } from 'react'
import { useTaskContext } from '../context/TaskContext'

export const useTasks = () => {
  const {
    tasks,
    loading,
    error,
    getTasks,
    addTask,
    updateTask,
    deleteTask,
    clearCompleted,
    searchTasks,
  } = useTaskContext()

  useEffect(() => {
    getTasks()
  }, [getTasks])

  const handleAdd = useCallback(
    async (title) => {
      return await addTask(title)
    },
    [addTask]
  )

  const handleUpdate = useCallback(
    async (id, updates) => {
      return await updateTask(id, updates)
    },
    [updateTask]
  )

  const handleDelete = useCallback(
    async (id) => {
      return await deleteTask(id)
    },
    [deleteTask]
  )

  const handleClearCompleted = useCallback(async () => {
    return await clearCompleted()
  }, [clearCompleted])

  const handleSearch = useCallback(
    async (keyword) => {
      return await searchTasks(keyword)
    },
    [searchTasks]
  )

  const handleRefresh = useCallback(() => {
    getTasks()
  }, [getTasks])

  return {
    tasks,
    loading,
    error,
    addTask: handleAdd,
    updateTask: handleUpdate,
    deleteTask: handleDelete,
    clearCompleted: handleClearCompleted,
    searchTasks: handleSearch,
    refreshTasks: handleRefresh,
  }
}
