import './App.css'
import TaskForm from './components/TaskForm'
import Header from './components/Header'
import Stats from './components/Stats'
import TaskList from './components/TaskList'

function App() {
  return (
    <>
      <Header />
      <main>
        <TaskForm />
        <Stats />
        <TaskList />
      </main>
    </>
  )
}

export default App