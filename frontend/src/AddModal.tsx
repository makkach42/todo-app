import { useState } from "react";
import { customFetch, showToast } from "./App";

interface AddModalProps {
  onClose: () => void;
  onSaved: () => void;
}

function AddModal({ onClose, onSaved }: AddModalProps) {
  const [newTask, setNewTask] = useState("");

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-black/60"
      onClick={onClose}
    >
      <form
        className="w-full max-w-md rounded-2xl border-2 bg-neutral-900 p-5"
        onClick={(e) => e.stopPropagation()}
        onSubmit={async (e) => {
          e.preventDefault();
          const trimmed = newTask.trim();
          if (!trimmed) return;

          try {
            await customFetch("/todos/", {
              method: "POST",
              headers: { "Content-Type": "application/json" },
              body: JSON.stringify({ the_task: trimmed }),
            });
            setNewTask("");
            onClose();
            onSaved();
          } catch (err) {
            showToast(err);
          }
        }}
      >
        <h2 className="mb-3 text-lg font-semibold">New task</h2>
        <input
          type="text"
          value={newTask}
          onChange={(e) => setNewTask(e.target.value)}
          placeholder="What needs to be done?"
          autoFocus
          className="mb-4 w-full rounded-xl border px-3 py-2"
        />
        <div className="flex justify-end gap-2">
          <button
            type="button"
            className="rounded-full border-2 px-4 py-1 hover:bg-gray-500 hover:text-gray-900"
            onClick={onClose}
          >
            Cancel
          </button>
          <button
            type="submit"
            className="rounded-full border-2 px-4 py-1 hover:bg-gray-500 hover:text-gray-900"
          >
            Save
          </button>
        </div>
      </form>
    </div>
  );
}

export default AddModal;