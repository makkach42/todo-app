import { useEffect, useState } from 'react'

interface Task {
  done: boolean,
  the_task: string,
}

const API_URL = "http://localhost:8000";

export async function customFetch<T>(endpoint: string): Promise<T> {
  const res = await fetch(`${API_URL}${endpoint}`);
  if (!res.ok) throw new Error(`HTTP ${res.status}`);
  return res.json();
}

export function showToast(err: unknown) {
  const message = err instanceof Error ? err.message : String(err);
  console.error(`[toast] ${message}`);
}

function App() {

  const [add, setAdd] = useState(false)
  const [del, setDelete] = useState(false)
  const [tasks, setTasks] = useState<Task[]>([])


  useEffect(() => {
    let cancelled = false;
    customFetch("/api/get_tasks")
    .then((res) => {
      if (!cancelled)
        setTasks(res)
    })
    .catch((err) => {
      showToast(err)
    })
    return () => {cancelled = true}
  }, [])

  return (
    <>
    <main className="todo">
      <h1>Todo</h1>
      <div className="flex gap-3 justify-end pr-3 pt-5">
        <button className="border-2 rounded-full p-2 hover:bg-purple-500 hover:text-green-300 hover:border-text-green-300">+Add</button>
        <button className="border-2 rounded-full p-2 hover:bg-purple-500 hover:text-green-300 hover:border-text-green-300">-Delete</button>
      </div>
      <h3 className='flex p-9'>list of tasks:</h3>
      {tasks.length === 0 ? (<p>nothing to be displayed</p>) : (tasks.map((todo) => {
        <li>todo.the_task</li>
      }))}

    </main>
    </>
  )
}

export default App
