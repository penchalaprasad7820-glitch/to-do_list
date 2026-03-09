import React, { useState, useEffect } from 'react';
import { Plus, Trash2, CheckCircle2, Circle, ListTodo, Calendar, Sparkles, LogOut } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';
import Auth from './components/Auth';
import './index.css';

export default function App() {
  const [tasks, setTasks] = useState(() => {
    const saved = localStorage.getItem('classic-todo-tasks');
    if (saved) {
      try {
        return JSON.parse(saved);
      } catch (e) {
        return [];
      }
    }
    // Default initial tasks for demo/first load
    return [
      { id: '1', text: 'Design the new landing page', completed: false, createdAt: Date.now() - 10000 },
      { id: '2', text: 'Review pull requests', completed: true, createdAt: Date.now() - 20000 },
      { id: '3', text: 'Team meeting at 3 PM', completed: false, createdAt: Date.now() - 30000 }
    ];
  });

  const [inputValue, setInputValue] = useState('');
  const [filter, setFilter] = useState('all'); // 'all', 'active', 'completed'
  const [user, setUser] = useState(() => localStorage.getItem('todo-user') || null);

  const handleLogin = (username) => {
    setUser(username);
    localStorage.setItem('todo-user', username);
  };

  const handleLogout = () => {
    setUser(null);
    localStorage.removeItem('todo-user');
  };

  useEffect(() => {
    localStorage.setItem('classic-todo-tasks', JSON.stringify(tasks));
  }, [tasks]);

  const addTask = (e) => {
    e.preventDefault();
    if (!inputValue.trim()) return;

    // Fallback if crypto.randomUUID isn't available
    const generateId = () => {
      return typeof crypto.randomUUID === 'function'
        ? crypto.randomUUID()
        : Date.now().toString() + Math.random().toString(36).substring(2);
    };

    const newTask = {
      id: generateId(),
      text: inputValue.trim(),
      completed: false,
      createdAt: Date.now()
    };

    setTasks([newTask, ...tasks]);
    setInputValue('');
  };

  const toggleTask = (id) => {
    setTasks(tasks.map(t => t.id === id ? { ...t, completed: !t.completed } : t));
  };

  const deleteTask = (id) => {
    setTasks(tasks.filter(t => t.id !== id));
  };

  const clearCompleted = () => setTasks(tasks.filter(t => !t.completed));

  const filteredTasks = tasks.filter(t => {
    if (filter === 'active') return !t.completed;
    if (filter === 'completed') return t.completed;
    return true;
  });

  const stats = {
    total: tasks.length,
    completed: tasks.filter(t => t.completed).length,
    active: tasks.filter(t => !t.completed).length
  };

  const formatTime = (timestamp) => {
    return new Intl.DateTimeFormat('en-US', { hour: 'numeric', minute: 'numeric' }).format(new Date(timestamp));
  };

  if (!user) {
    return <Auth onLogin={handleLogin} />;
  }

  return (
    <div className="todo-card">
      <div className="app-container">
        <header className="app-header">
          <div className="header-top">
            <div className="title-container">
              <h1>TO-DO LIST</h1>
            </div>
            <div className="user-control">
              <div className="stats-badge">
                <Sparkles size={18} />
                <span>{stats.completed}</span> / {stats.total}
              </div>
              <button className="logout-btn" onClick={handleLogout} title="Logout">
                <LogOut size={20} />
              </button>
            </div>
          </div>
        </header>

        <div className="input-section">
          <form className="form-container" onSubmit={addTask}>
            <input
              type="text"
              className="task-input"
              placeholder="Enter the task..."
              value={inputValue}
              onChange={(e) => setInputValue(e.target.value)}
            />
            <button type="submit" className="add-btn" disabled={!inputValue.trim()}>
              <Plus size={24} />
            </button>
          </form>
        </div>

        <div className="filters">
          <button
            className={`filter-btn ${filter === 'all' ? 'active' : ''}`}
            onClick={() => setFilter('all')}
          >
            All
          </button>
          <button
            className={`filter-btn ${filter === 'active' ? 'active' : ''}`}
            onClick={() => setFilter('active')}
          >
            Active
          </button>
          <button
            className={`filter-btn ${filter === 'completed' ? 'active' : ''}`}
            onClick={() => setFilter('completed')}
          >
            Completed
          </button>

          {stats.completed > 0 && (
            <button
              className="clear-btn"
              onClick={clearCompleted}
              title="Clear completed tasks"
            >
              Clear Done
            </button>
          )}
        </div>

        <div className="tasks-container">
          <AnimatePresence>
            {filteredTasks.length > 0 ? (
              filteredTasks.map((task) => (
                <motion.div
                  key={task.id}
                  initial={{ opacity: 0, y: 15, scale: 0.98 }}
                  animate={{ opacity: 1, y: 0, scale: 1 }}
                  exit={{ opacity: 0, scale: 0.95, transition: { duration: 0.2 } }}
                  transition={{ duration: 0.3, type: 'spring', bounce: 0.3 }}
                  layout
                  className="task-item"
                >
                  <button
                    className={`checkbox-btn ${task.completed ? 'completed' : ''}`}
                    onClick={() => toggleTask(task.id)}
                    aria-label={task.completed ? "Mark as active" : "Mark as complete"}
                  >
                    {task.completed ? <CheckCircle2 size={24} /> : <Circle size={24} />}
                  </button>

                  <div className="task-content">
                    <span className={`task-text ${task.completed ? 'completed' : ''}`}>
                      {task.text}
                    </span>
                    <span className="task-time">
                      <Calendar size={14} />
                      {formatTime(task.createdAt)}
                    </span>
                  </div>

                  <button
                    className="delete-btn"
                    onClick={() => deleteTask(task.id)}
                    aria-label="Delete task"
                  >
                    <Trash2 size={20} />
                  </button>
                </motion.div>
              ))
            ) : (
              <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                className="empty-state"
              >
                <div className="empty-icon">
                  <ListTodo size={40} color="var(--accent)" strokeWidth={1.5} />
                </div>
                <h3>No tasks found</h3>
                <p>
                  {filter === 'all'
                    ? "You don't have any tasks yet. Add one above to get started!"
                    : `You don't have any ${filter} tasks at the moment.`}
                </p>
              </motion.div>
            )}
          </AnimatePresence>
        </div>
      </div>
    </div>
  );
}
