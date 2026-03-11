import { useEffect, useState } from 'react'
import TaskForm from '../components/TaskForm'
import TaskCard from '../components/TaskCard'
import TaskStats from '../components/TaskStats'
import { createTask } from '../interfaces/task'

function HomePage() {
  const [tasks, setTasks] = useState([])
  const [editingTask, setEditingTask] = useState(null)

  useEffect(() => {
    const storedTasks = localStorage.getItem('tasks')
    if (storedTasks) {
      setTasks(JSON.parse(storedTasks))
    }
  }, [])

  useEffect(() => {
    localStorage.setItem('tasks', JSON.stringify(tasks))
  }, [tasks])

  const handleAddTask = ({ title, description }) => {
    const newTask = createTask(title, description)
    setTasks((prev) => [newTask, ...prev])
  }

  const handleDeleteTask = (id) => {
    setTasks((prev) => prev.filter((task) => task.id !== id))
    if (editingTask?.id === id) setEditingTask(null)
  }

  const handleEditClick = (task) => {
    setEditingTask(task)
    window.scrollTo({ top: 0, behavior: 'smooth' })
  }

  const handleUpdateTask = ({ title, description }) => {
    setTasks((prev) =>
      prev.map((task) =>
        task.id === editingTask.id ? { ...task, title, description } : task
      )
    )
    setEditingTask(null)
  }

  const handleToggleComplete = (id) => {
    setTasks((prev) =>
      prev.map((task) =>
        task.id === id ? { ...task, completed: !task.completed } : task
      )
    )
  }

  return (
    <div className="min-h-screen py-10 px-4">
      <div className="max-w-5xl mx-auto space-y-8">
        <header className="text-center">
          <h1 className="text-4xl font-bold text-slate-800">Kunter Kavadar TODO App</h1>
        </header>

        <TaskStats tasks={tasks} />

        <TaskForm
          onSubmit={editingTask ? handleUpdateTask : handleAddTask}
          editingTask={editingTask}
          onCancel={() => setEditingTask(null)}
        />

        <section className="space-y-4">
          <h2 className="text-2xl font-bold">Görev Listesi</h2>

          {tasks.length === 0 ? (
            <div className="bg-white p-6 rounded-2xl shadow-md text-slate-500">
              Henüz görev eklenmedi.
            </div>
          ) : (
            tasks.map((task) => (
              <TaskCard
                key={task.id}
                task={task}
                onDelete={handleDeleteTask}
                onEdit={handleEditClick}
                onToggleComplete={handleToggleComplete}
              />
            ))
          )}
        </section>
      </div>
    </div>
  )
}

export default HomePage