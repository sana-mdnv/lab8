import { useState } from 'react';
import { useTodos } from './context/TodoContext';
import TodoForm from './components/TodoForm';
import TodoList from './components/TodoList';
import TodoFilters from './components/TodoFilters';

export default function App() {
  const { todos, toggleTodo, deleteTodo, editTodo, clearCompleted } = useTodos();
  const [filter, setFilter] = useState('all');

  // Вычисляемый список — не храним отдельно в state
  const filteredTodos = todos.filter((todo) => {
    if (filter === 'active') return !todo.completed;
    if (filter === 'completed') return todo.completed;
    return true;
  });

  const activeCount = todos.filter((t) => !t.completed).length;

  return (
    <div className="app">
      <h1>📝 Todo-лист</h1>
      <TodoForm />
      <TodoFilters
        filter={filter}
        onChange={setFilter}
        activeCount={activeCount}
      />
      <TodoList
        todos={filteredTodos}
        onToggle={toggleTodo}
        onDelete={deleteTodo}
        onEdit={editTodo}
      />
      {todos.some((t) => t.completed) && (
        <button className="clear-btn" onClick={clearCompleted}>
          Очистить выполненные
        </button>
      )}
    </div>
  );
}