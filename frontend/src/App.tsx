import { useEffect, useState } from 'react'
import AddModal from './AddModal'
import EditModal from './EditModal';

export interface Task {
  id?: string
  done?: boolean,
  the_task: string,
}

export async function customFetch<T>(endpoint: string, options?: RequestInit): Promise<T> {
  const res = await fetch(`http://localhost:8000${endpoint}`, options);
  if (!res.ok) throw new Error(`HTTP ${res.status}`);
  return res.json();
}

export function showToast(err: unknown) {
  const message = err instanceof Error ? err.message : String(err);
  console.error(`[toast] ${message}`);
}

function App() {
  const [add, setAdd] = useState(false)
  const [refresh, setRefresh] = useState(0)
  const [tasks, setTasks] = useState<Task[]>([])
  const [edit, setEdit] = useState(false) 
  const [editting, setEditing] = useState<Task>()

  useEffect(() => {
    let cancelled = false;
    customFetch<Task[]>("/todos/")
      .then((res) => {
        if (!cancelled)
          setTasks(res)
      })
      .catch((err) => {
        showToast(err)
      })
    return () => { cancelled = true }
  }, [refresh])

  return (
    <>
      <main className="todo">
        <h1 className='flex justify-center'>Todo</h1>
        <div className="flex gap-3 justify-end pr-5 pt-5">
          <button className="border-2 rounded-full p-2 hover:bg-gray-500 hover:text-gray-900" onClick={() => { setAdd(true) }}>+Add</button>
        </div>
        <h3 className='flex p-9'>list of tasks:</h3>
        {add && <AddModal onSaved={() => setRefresh(refresh + 1)} onClose={() => setAdd(false)} />}
        {editting && edit && <EditModal onSaved={() => setRefresh(refresh + 1)} onClose={() => setEdit(false)} element={editting}/>}
        <div className='border-2 pt-4 pb-4 m-6 rounded-2xl'>
          {tasks.length === 0 ? (<p className='flex justify-center'>nothing to be displayed</p>) : (
            <ul>{tasks.map((t, i) => (
              <li key={i}>
                <div className="flex items-center mr-5 ml-5 pt-2 pb-2">
                  <input type="checkbox" checked={t.done ?? false} onChange={async (e) => {
                    let value = e.target.value
                    try {
                      await customFetch("/todos/", {
                        method: "PUT",
                        headers: {"Content-Type": "application/json"},
                        body: JSON.stringify({id: t.id, the_task: t.the_task, done: !t.done})
                      })
                      setRefresh(refresh + 1);
                    }
                    catch (err) {
                      showToast(err)
                    }
                  }}></input>
                  <p className='pl-5'>task {i + 1}: {t.the_task}</p>
                  <div className="flex ml-auto pr-4 gap-1">
                    <button className="border-2 rounded-2xl p-1 hover:bg-gray-500 hover:text-gray-900" onClick={async () => {
                      try {
                        await customFetch("/todos/", {
                          method: "DELETE",
                          headers: { "Content-Type": "application/json" },
                          body: JSON.stringify(`${t.id}`)
                        })
                        setRefresh(refresh + 1);
                      }
                      catch (err) {
                        showToast(err)
                      }
                    }}>delete</button>
                    <button className='border-2 rounded-2xl p-1 hover:bg-gray-500 hover:text-gray-900' onClick={() => {setEdit(true); setEditing(t)}}>edit</button>
                  </div>
                </div>
                {i < tasks.length - 1 && (<div className="mx-auto w-7/8 border-b border-gray-700" />)}
              </li>
            ))}
            </ul>)}
        </div>
      </main>
    </>
  )
}

export default App