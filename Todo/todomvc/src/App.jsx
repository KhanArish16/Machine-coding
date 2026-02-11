import React, { useState, useEffect, useMemo } from "react";
import "./App.css";

function App() {
  const [todos, setTodos] = useState(() => {
    const saved = localStorage.getItem("todos-mvc");
    return saved ? JSON.parse(saved) : [];
  });
  const [inputValue, setInputValue] = useState("");
  const [filter, setFilter] = useState("all"); // all, active, completed
  const [editingId, setEditingId] = useState(null);

  // Persistence
  useEffect(() => {
    localStorage.setItem("todos-mvc", JSON.stringify(todos));
  }, [todos]);

  // Derived State
  const filteredTodos = useMemo(() => {
    if (filter === "active") return todos.filter((t) => !t.completed);
    if (filter === "completed") return todos.filter((t) => t.completed);
    return todos;
  }, [todos, filter]);

  const activeCount = todos.filter((t) => !t.completed).length;
  const hasCompleted = todos.some((t) => t.completed);

  // Actions
  const addTodo = (e) => {
    if (e.key === "Enter" && inputValue.trim()) {
      setTodos([...todos, { id: Date.now(), text: inputValue.trim(), completed: false }]);
      setInputValue("");
    }
  };

  const toggleTodo = (id) => {
    setTodos(todos.map((t) => (t.id === id ? { ...t, completed: !t.completed } : t)));
  };

  const removeTodo = (id) => {
    setTodos(todos.filter((t) => t.id !== id));
  };

  const toggleAll = () => {
    const allCompleted = todos.every((t) => t.completed);
    setTodos(todos.map((t) => ({ ...t, completed: !allCompleted })));
  };

  const clearCompleted = () => {
    setTodos(todos.filter((t) => !t.completed));
  };

  return (
    <div className="todo-app">
      <h1 className="todo-title">todos</h1>
      
      <div className="todo-card">
        <header className="todo-header">
          {todos.length > 0 && (
            <button 
              className={`toggle-all-btn ${todos.every(t => t.completed) ? 'active' : ''}`} 
              onClick={toggleAll}
            >
              ❯
            </button>
          )}
          <input
            className="new-todo"
            placeholder="What needs to be done?"
            value={inputValue}
            onChange={(e) => setInputValue(e.target.value)}
            onKeyDown={addTodo}
            autoFocus
          />
        </header>

        <ul className="todo-list">
          {filteredTodos.map((todo) => (
            <li key={todo.id} className={`todo-item ${todo.completed ? "completed" : ""}`}>
              <div className="view">
                <input
                  type="checkbox"
                  className="toggle-check"
                  checked={todo.completed}
                  onChange={() => toggleTodo(todo.id)}
                />
                <label onDoubleClick={() => setEditingId(todo.id)}>
                  {todo.text}
                </label>
                <button className="destroy" onClick={() => removeTodo(todo.id)}>×</button>
              </div>
            </li>
          ))}
        </ul>

        {todos.length > 0 && (
          <footer className="todo-footer">
            <span className="todo-count">
              <strong>{activeCount}</strong> {activeCount === 1 ? "item" : "items"} left
            </span>
            
            <div className="todo-filters">
              {["all", "active", "completed"].map((f) => (
                <button
                  key={f}
                  className={filter === f ? "selected" : ""}
                  onClick={() => setFilter(f)}
                >
                  {f.charAt(0).toUpperCase() + f.slice(1)}
                </button>
              ))}
            </div>

            {hasCompleted && (
              <button className="clear-completed" onClick={clearCompleted}>
                Clear completed
              </button>
            )}
          </footer>
        )}
      </div>
    </div>
  );
}

export default App;