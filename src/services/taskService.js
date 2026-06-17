import { mockTasks } from '../data/mockTasks'

const STORAGE_KEY = 'curd-app-tasks'

const loadTasksFromStorage = () => {
  try {
    const stored = localStorage.getItem(STORAGE_KEY)
    if (stored) {
      return JSON.parse(stored)
    }
  } catch {
    console.warn('Failed to load tasks from localStorage')
  }
  return [...mockTasks]
}

const saveTasksToStorage = (tasks) => {
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(tasks))
  } catch {
    console.warn('Failed to save tasks to localStorage')
  }
}

let tasks = loadTasksFromStorage()

const delay = (ms) => new Promise((resolve) => setTimeout(resolve, ms))

export const taskService = {
  getTasks: async () => {
    await delay(300)
    return Promise.resolve([...tasks])
  },

  createTask: async (title) => {
    await delay(300)
    const newTask = {
      id: Date.now().toString(),
      title,
      completed: false,
      createdAt: new Date().toISOString(),
    }
    tasks.unshift(newTask)
    saveTasksToStorage(tasks)
    return Promise.resolve(newTask)
  },

  updateTask: async (id, updates) => {
    await delay(300)
    const index = tasks.findIndex((t) => t.id === id)
    if (index !== -1) {
      tasks[index] = {
        ...tasks[index],
        ...updates,
      }
      saveTasksToStorage(tasks)
      return Promise.resolve(tasks[index])
    }
    return Promise.resolve(null)
  },

  deleteTask: async (id) => {
    await delay(300)
    const index = tasks.findIndex((t) => t.id === id)
    if (index !== -1) {
      const deleted = tasks.splice(index, 1)[0]
      saveTasksToStorage(tasks)
      return Promise.resolve(deleted)
    }
    return Promise.resolve(null)
  },

  clearCompleted: async () => {
    await delay(300)
    const completedCount = tasks.filter((t) => t.completed).length
    tasks = tasks.filter((t) => !t.completed)
    saveTasksToStorage(tasks)
    return Promise.resolve(completedCount)
  },

  searchTasks: async (keyword) => {
    await delay(200)
    const lowerKeyword = keyword.toLowerCase()
    const filtered = tasks.filter((t) =>
      t.title.toLowerCase().includes(lowerKeyword)
    )
    return Promise.resolve(filtered)
  },
}
