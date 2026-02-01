import { useEffect, useState, useCallback } from "react";
import { useNavigate } from "react-router-dom";
import API from "../api";


export default function Dashboard() {
  const [tasks, setTasks] = useState([]);
  const [title, setTitle] = useState("");
  const [description, setDescription] = useState("");
  const [editId, setEditId] = useState(null); // track edit mode

  const userId = localStorage.getItem("userId");
  const navigate = useNavigate();

  const fetchTasks = useCallback(async () => {
  const res = await API.get(`/tasks/${userId}`);
  setTasks(res.data);
}, [userId]);

  useEffect(() => {
  fetchTasks();
}, [fetchTasks]);


  const saveTask = async () => {
    if (editId) {
      // Update existing task
      await API.put(`/tasks/${editId}`, { title, description });
      setEditId(null);
    } else {
      // Create new task
      await API.post(`/tasks/${userId}`, { title, description });
    }

    setTitle("");
    setDescription("");
    fetchTasks();
  };

  const deleteTask = async (id) => {
    await API.delete(`/tasks/${id}`);
    fetchTasks();
  };

  const startEdit = (task) => {
    setTitle(task.title);
    setDescription(task.description);
    setEditId(task.id);
  };

  const logout = () => {
    localStorage.removeItem("userId");
    navigate("/");
  };

  return (
    <div className="dashboard">
      <h2 className="page-title">My Tasks</h2>

      <div className="task-form">
        <input
          placeholder="Title"
          value={title}
          onChange={e => setTitle(e.target.value)}
        />
        <input
          placeholder="Description"
          value={description}
          onChange={e => setDescription(e.target.value)}
        />

        <button className="add-btn" onClick={saveTask}>
          {editId ? "Update Task" : "Add Task"}
        </button>

         <button className="logout-btn" onClick={logout}>
    Logout
  </button>
      </div>

      <div className="task-list">
        {tasks.length === 0 && <p>No tasks yet</p>}

        {tasks.map(t => (
          <div key={t.id} className="task-card">
            <div className="task-text">
              <strong>{t.title}</strong>
              <p>{t.description}</p>
            </div>
            <div className="task-actions">
              <button onClick={() => startEdit(t)}>Edit</button>
              <button className="delete-btn" onClick={() => deleteTask(t.id)}>Delete</button>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
