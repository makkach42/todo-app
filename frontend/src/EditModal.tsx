import { useState } from "react";
import { customFetch, showToast, type Task } from "./App";


interface EditModalProps {
    onClose: () => void;
    onSaved: () => void;
    element: Task
}

function EditModal({ onClose, onSaved, element }: EditModalProps) {
    const [task, setTask] = useState("")
    return (
        <div className="fixed inset-0  flex justify-center items-center bg-black/60" onClick={onClose}>
            <form className="w-full max-w-md border-2 rounded-2xl p-3" onClick={(e) => e.stopPropagation()} onSubmit={async (e) => {
                e.preventDefault()
                let new_task = task.trim()
                if (!new_task)
                    return ;
                try {
                    await customFetch("/todos/", {
                        method: "PUT",
                        headers: {"Content-type": "application/json"},
                        body: JSON.stringify({id: element.id, the_task: new_task, done: element.done})
                    })
                    setTask("");
                    onClose();
                    onSaved();
                }
                catch (err) {
                    showToast(err)
                }
            }}>
                <h2>New Task</h2>
                <input type="text" placeholder="What needs to be done?" className="border-2 w-full mb-2 mt-2 p-2 rounded-2xl" onChange={(e) => setTask(e.target.value)}/>
                <div className="flex justify-end gap-2">
                    <button type="button" onClick={onClose} className="border-2 p-2 rounded-full hover:bg-gray-500 hover:text-gray-900">cancel</button>
                    <button type="submit" className="border-2 p-2 rounded-full hover:bg-gray-500 hover:text-gray-900">Save</button>
                </div>
            </form>
        </div>
    )
}

export default EditModal