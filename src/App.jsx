import './App.css'
import TaskForm from './components/TaskForm/TaskForm'
import Header from './components/Header/Header'
import Stats from './components/Stats/Stats'
import TaskList from './components/TaskList/TaskList'

const App = () => (
  <>
    <Header />
    <main className="max-w-2xl mx-auto px-4 pb-12">
      <TaskForm />
      <Stats />
      <TaskList />
    </main>
  </>
)

export default App
