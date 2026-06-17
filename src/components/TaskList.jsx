import TaskItem from './TaskItem'

const TaskList = ({ tasks, onToggle, onUpdate, onDelete }) => {
  if (!tasks || tasks.length === 0) {
    return (
      <div
        style={{
          textAlign: 'center',
          padding: '40px',
          backgroundColor: '#fafafa',
          borderRadius: 8,
        }}
      >
        <p style={{ fontSize: '16px', color: '#999' }}>No tasks yet. Add one above.</p>
      </div>
    )
  }

  return (
    <div style={{ backgroundColor: '#fff', borderRadius: 8, overflow: 'hidden' }}>
      {tasks.map((task) => (
        <TaskItem
          key={task.id}
          task={task}
          onToggle={onToggle}
          onUpdate={onUpdate}
          onDelete={onDelete}
        />
      ))}
    </div>
  )
}

export default TaskList
