import './App.css';

import { useState } from 'react';

import Layout from './components/Layout';
import Stats from './components/Stats/Stats';
import TaskForm from './components/TaskForm/TaskForm';
import TaskList from './components/TaskList/TaskList';
import { TaskContext } from './context/TaskContext';

function App() {
  const [data, setData] = useState([]);
  return (
    <TaskContext.Provider value={{ data, setData }}>
      <Layout totalTasks={data.length}>
        <TaskForm />
        <Stats />
        <TaskList />
      </Layout>
    </TaskContext.Provider>
  );
}

export default App;
