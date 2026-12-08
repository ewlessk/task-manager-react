import './App.css'
import { useState } from 'react'
import Layout from './components/Layout'
import TaskForm from './components/TaskForm/TaskForm'
import Stats from './components/Stats/Stats'
import TaskList from './components/TaskList/TaskList'

function App() {
  const [data, setData] = useState([])
  return (
    <Layout>
      <TaskForm setData={setData} />
      <Stats data={data} />
      <TaskList data={data} setData={setData} />
    </Layout>
  )
}

export default App
