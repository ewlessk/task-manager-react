import './App.css'
import { useState } from 'react'
import Header from './components/Header/Header'
import TaskForm from './components/TaskForm/TaskForm'
import Stats from './components/Stats/Stats'
import TaskList from './components/TaskList/TaskList'

function App() {
  const [tasks, setTasks] = useState([]);
  return (
    <>
      <Header />

      <main className="app">
        <TaskForm setTasks={setTasks} />
        <Stats tasks={tasks} />
        <TaskList tasks={tasks} setTasks={setTasks} />
      </main>
    </>
  )
}

export default App