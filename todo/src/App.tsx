import { useEffect, useState } from 'react'
import './App.css'
import { RenderTask } from './components/RenderTask/RenderTask.tsx';
import type { Task } from './types.ts';
import { RenderAddTask } from './components/RenderAddTask/RenderAddTask.tsx';
import { type MyFilter } from './types.ts';
import { RenderFilter } from './components/RenderFilter/RenderFilterTask.tsx';

const createTaskId = () => Date.now() + Math.floor(Math.random() * 1000);

// Zaimplementować klasę TaskMenager :)

const initialTasks: Task[] = [
  {
    id: createTaskId(),
    name: 'Zrobić zadanie z matematyki',
    status: true,
  },
  {
    id: createTaskId(),
    name: 'Kupić minecraft',
    status: true,
  },
  {
    id: createTaskId(),
    name: 'Zdać kartkówkę z Lalki',
    status: true,
  },
];

function App() {
  const STORAGE_KEY = "my_tasks"; 

  const [tasks, setTasks] = useState<Task[]>(() => {
    const saved = localStorage.getItem(STORAGE_KEY);
    return saved ? JSON.parse(saved) : [];
  });

  const [filter, setFilter] = useState<MyFilter>("all");
  const [update, setUpdate] = useState(String);

  useEffect(() => {
    document.title = "Liczba aktywnych zadań: " + String(tasks.filter(task => !task.status).length);

    setUpdate("Ostatnia aktualizacja: " + new Date().toLocaleString('sv-SE'));
  }); 

  useEffect(() => {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(tasks));
  }, [tasks]);

  const addTask = (name: string) => {
    setTasks(prev => [
      ...prev,
      {
        id: createTaskId(),
        name: name,
        status: true,
      },
    ]);
  };

  const deleteTask = (id: number) => {
    setTasks(prev => prev.filter((task) => task.id !== id));
  };

  const changeStatus = (id: number, status: boolean) => {
    setTasks(prev => prev.map(task =>
        task.id === id ? { ...task, status: status } : task
    ));
  };

  return (
    <div className="p-2">
      <h1>Moje zadania</h1>
      <RenderAddTask addTask={addTask} />
      <RenderFilter filter={filter} setFilter={setFilter}/>

      {tasks.map((task) => (
        <RenderTask
          key={task.id}
          id={task.id}
          name={task.name}
          status={task.status}
          filter={filter}
          deleteTask={deleteTask}
          changeStatus={changeStatus}
        />
      ))}
      <p>{ update }</p>
    </div>
  );
}

export default App
