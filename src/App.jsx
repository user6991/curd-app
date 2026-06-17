import { TaskProvider } from './context/TaskContext'
import TasksPage from './pages/TasksPage'
import { ErrorBoundary } from 'react-error-boundary'
import { Button, Result } from 'antd'
import './styles/app.css'

function ErrorFallback({ error, resetErrorBoundary }) {
  return (
    <Result
      status="error"
      title="页面出错了"
      subTitle={`${error.message}`}
      extra={[
        <Button type="primary" key="console" onClick={resetErrorBoundary}>
          刷新页面
        </Button>,
      ]}
    />
  )
}

function App() {
  return (
    <ErrorBoundary FallbackComponent={ErrorFallback}>
      <TaskProvider>
        <TasksPage />
      </TaskProvider>
    </ErrorBoundary>
  )
}

export default App