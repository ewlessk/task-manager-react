import './App.css';

import { useState } from 'react';

import Layout from './components/Layout';
import Stats from './components/Stats/Stats';
import TaskForm from './components/TaskForm/TaskForm';
import TaskList from './components/TaskList/TaskList';

function App() {
  const [data, setData] = useState([]);
  return (
    <Layout totalTasks={data.length}>
      <TaskForm setData={setData} />
      <Stats data={data} />
      <TaskList data={data} setData={setData} />
    </Layout>
  );
}

export default App;
