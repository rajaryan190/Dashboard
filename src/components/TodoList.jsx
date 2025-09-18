import React, { useState } from 'react';
import { Plus, Check } from 'lucide-react';

function TodoList() {
  const [todos, setTodos] = useState([
    { id: '1', text: 'Add Holidays', completed: false },
    { id: '2', text: 'Meet with Client', completed: false },
    { id: '3', text: 'Chat with Adrian', completed: false },
    { id: '4', text: 'Review Proposals', completed: true },
    { id: '5', text: 'Update Documentation', completed: false },
    { id: '6', text: 'Management Call', completed: false },
    { id: '7', text: 'Add Payroll', completed: false },
    { id: '8', text: 'Policy for Increment', completed: false },
  ]);
  const [newTodo, setNewTodo] = useState('');

  const toggleTodo = (id) => {
    setTodos(todos.map(todo => 
      todo.id === id ? { ...todo, completed: !todo.completed } : todo
    ));
  };

  const addTodo = (text) => {
    if (text.trim()) {
      setTodos([...todos, { id: Date.now().toString(), text: text.trim(), completed: false }]);
      setNewTodo('');
    }
  };

  return (
    <div className="bg-white rounded-lg shadow p-6 h-full flex flex-col">
      <div className="flex justify-between items-center mb-4">
        <h3 className="text-lg font-semibold text-gray-800">Todo</h3>
        <span className="px-2 py-1 bg-blue-100 text-blue-700 rounded-full text-xs">
          {todos.filter(t => !t.completed).length}
        </span>
      </div>
      <div className="flex-1 space-y-3 mb-4">
        {todos.map((todo) => (
          <div 
            key={todo.id} 
            className="flex items-center p-3 border border-gray-200 rounded-lg cursor-pointer hover:bg-gray-50"
            onClick={() => toggleTodo(todo.id)}
          >
            <div
              className={`w-5 h-5 rounded-full border-2 flex items-center justify-center mr-3 transition-colors ${
                todo.completed 
                  ? 'bg-green-500 border-green-500 text-white' 
                  : 'border-gray-300 hover:border-green-400'
              }`}
            >
              {todo.completed && <Check className="w-3 h-3" />}
            </div>
            <span className={`flex-1 ${todo.completed ? 'line-through text-gray-500' : 'text-gray-900'}`}>
              {todo.text}
            </span>
          </div>
        ))}
      </div>
      <div className="border-t border-gray-200 pt-4">
        <div className="flex">
          <input
            type="text"
            value={newTodo}
            onChange={(e) => setNewTodo(e.target.value)}
            onKeyDown={(e) => {
              if (e.key === 'Enter') {
                addTodo(e.currentTarget.value);
                e.currentTarget.value = '';
              }
            }}
            placeholder="Add new task..."
            className="flex-1 border border-gray-300 rounded-l-md px-3 py-2 focus:outline-none focus:ring-2 focus:ring-blue-500"
          />
          <button 
            onClick={() => addTodo(newTodo)}
            className="bg-blue-600 text-white px-4 py-2 rounded-r-md hover:bg-blue-700"
          >
            <Plus className="w-4 h-4" />
          </button>
        </div>
      </div>
    </div>
  );
}

export default TodoList;