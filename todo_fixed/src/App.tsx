import './App.css'
import type { Task } from './templates'
import TaskItem from './components/task.tsx'

function App() {
  let tasks: Task[] = [
    {
      title: "Zrobić trening",
      active: false
    }, 
    {
      title: "Zrobić trening",
      active: false
    }
  ];
  
  return (
    <main className="container py-5" style={{ maxWidth: '720px' }}>
      <h1 className="mb-4 fw-bold">Moje zadania</h1>
      <div className="d-grid gap-3">
        {tasks.map((task, index) => (
          <TaskItem key={index} title={task.title} active={task.active} />
        ))}
      </div>
    </main>
  )
}

export default App 