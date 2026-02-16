import { useState } from "react";

export default function App() {
// this  state is for to store todoes 
  const [todos, setTodos] = useState([]); 
// this state is for to  handle input data 
  const [input, setInput] = useState("");

  const addTodo = () => {
    if (!input.trim()) return;
    setTodos([...todos, { id: Date.now(), text: input, completed: false }]);
    setInput("");
  };

  const deleteTodo = (id) => setTodos(todos.filter(todo => todo.id !== id));

  const editTodo = (id) => {
    const todo = todos.find(t => t.id === id);
    const newText = prompt("Edit todo:", todo.text);
    if (!newText) return;
    setTodos(todos.map(t => t.id === id ? { ...t, text: newText } : t));
  };

// this \function is for checkboxes . for mark completed and uncompleted

  const toggleComplete = (id) => {
    setTodos(
      todos.map(t => t.id === id ? { ...t, completed: !t.completed } : t)
    );
  };

  return (
    <div className="max-w-md mx-auto mt-10 p-6 bg-white rounded shadow">
      <h1 className="text-2xl font-bold text-center mb-4">Todo App</h1>

      {/*  this is for entering Input */}
      <div className="flex mb-4">
        <input
          type="text"
          value={input}
          onChange={e => setInput(e.target.value)}
          placeholder="Enter todo"
          className="flex-1 border rounded px-3 py-1 mr-2 focus:outline-blue-500"
        />
        <button
          onClick={addTodo}
          className="bg-blue-500 text-white px-4 py-1 rounded hover:bg-blue-600"
        >
          Add
        </button>
      </div>

      
      {/*// this is for to render the todo array. Means showing todo on screen } */}
      <ul>
        {todos.map(todo => (
          <li
            key={todo.id}
            className="flex items-center justify-between mb-2 p-2 border rounded"
          >
            <div className="flex items-center">
              <input
                type="checkbox"
                checked={todo.completed}
                onChange={() => toggleComplete(todo.id)}
                className="mr-2"
              />

      {/*  // this lower is for the checkbox . to mark complete or not based on condition  */}

 <span >

                {todo.text}
              </span>
            </div>

            <div>
              <button
                onClick={() => editTodo(todo.id)}
                className="text-yellow-500 font-semibold mr-2"
              >
                Edit
              </button>
              <button
                onClick={() => deleteTodo(todo.id)}
                className="text-red-500 font-semibold"
              >
                Delete
              </button>
            </div>
          </li>
        ))}
      </ul>
    </div>
  );
}
