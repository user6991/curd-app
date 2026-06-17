import { createContext, useContext, useState, useCallback } from 'react'
import { taskService } from '../services/taskService'

export const TaskContext = createContext(null)

export const TaskProvider = ({ children }) => {
  const [tasks, setTasks] = useState([])
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState(null)

  const getTasks = useCallback(async () => {
    setLoading(true)
    setError(null)
    try {
      const data = await taskService.getTasks()
      setTasks(data)
    } catch (err) {
      setError(err.message)
    } finally {
      setLoading(false)
    }
  }, [])

  const addTask = useCallback(async (title) => {
    setLoading(true)
    setError(null)
    try {
      const newTask = await taskService.createTask(title)
      setTasks((prev) => [newTask, ...prev])
      return newTask
    } catch (err) {
      setError(err.message)
      throw err
    } finally {
      setLoading(false)
    }
  }, [])

  const updateTask = useCallback(async (id, updates) => {
    setLoading(true)
    setError(null)
    try {
      const updatedTask = await taskService.updateTask(id, updates)
      setTasks((prev) =>
        prev.map((t) => (t.id === id ? updatedTask : t))
      )
      return updatedTask
    } catch (err) {
      setError(err.message)
      throw err
    } finally {
      setLoading(false)
    }
  }, [])

  const deleteTask = useCallback(async (id) => {
    setLoading(true)
    setError(null)
    try {
      await taskService.deleteTask(id)
      setTasks((prev) => prev.filter((t) => t.id !== id))
    } catch (err) {
      setError(err.message)
      throw err
    } finally {
      setLoading(false)
    }
  }, [])

  const clearCompleted = useCallback(async () => {
    setLoading(true)
    setError(null)
    try {
      const count = await taskService.clearCompleted()
      setTasks((prev) => prev.filter((t) => !t.completed))
      return count
    } catch (err) {
      setError(err.message)
      throw err
    } finally {
      setLoading(false)
    }
  }, [])

  const searchTasks = useCallback(async (keyword) => {
    setLoading(true)
    setError(null)
    try {
      const data = await taskService.searchTasks(keyword)
      setTasks(data)
    } catch (err) {
      setError(err.message)
    } finally {
      setLoading(false)
    }
  }, [])

  const value = {
    tasks,
    loading,
    error,
    getTasks,
    addTask,
    updateTask,
    deleteTask,
    clearCompleted,
    searchTasks,
  }

  return (
    <TaskContext.Provider value={value}>
      {children}
    </TaskContext.Provider>
  )
}

export const useTaskContext = () => {
  const context = useContext(TaskContext)
  if (!context) {
    throw new Error('useTaskContext must be used within a TaskProvider')
  }
  return context
}