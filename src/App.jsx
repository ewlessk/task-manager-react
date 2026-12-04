import './App.css'

import Header from './components/Header/Header'
import TaskForm from './components/TaskForm/TaskForm'
import Stats from './components/Stats/Stats'
import TaskList from './components/TaskList/TaskList'

function App() {
  return (
    <>
      <Header />

      <main className="app">
        <TaskForm />
        <Stats />
        <TaskList />
      </main>
    </>
  )
}

export default App