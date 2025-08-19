import {useState} from 'react';
import './App.css';

function App() {

  //state for the list of to-dos
   const [todos, setTodos] = useState([]);
  //state for the current input value
   const [title, setTitle] = useState('');
   const [time, setTime] = useState('');
   const [description, setDescription] = useState();
  //handles adding a new to=do 
  const handleAddTodo = (e) => {
    e.preventDefault(); // prevents the form from refreshing the page
    if (title.trim() !== ''){
      const newTask = {
        title,
        time,
        description,
        done: false
      };
      setTodos([...todos, newTask]);
      setTitle('');
      setTime('');
      setDescription('');
    }
  };
  const toggleDone = (index) => {
    const updatedTodos = [...todos];
    updatedTodos[index].done = !updatedTodos[index].done;
    setTodos(updatedTodos);
  };
  //delete a task
  const handleDeleteTodo = (indexToDelete) => {
    const newTodos = todos.filter((_, index) => index !== indexToDelete);
    setTodos(newTodos);
  };

    //
    const doneTasks = todos.filter(todo => todo.done);
  const notDoneTasks = todos.filter(todo => !todo.done);
  return (
    <div className="todo-container">
      <h1>My To-Do List</h1>
      {/*  Form to add an new task */}
      <form onSubmit = {handleAddTodo}>
        <input
        type="text"
        value={title}
        onChange={(e) => setTitle(e.target.value)}
          placeholder="Task title"
/>
<input
type="datetime-local"
value={time}
onChange={(e) => setTime(e.target.value)}
/>
<textarea
value={description}
onChange={(e) => setDescription(e.target.value)}
placeholder='Task description'
/>
<button type="submit">Add Task</button>
  </form>
  {/* Section for tasks not yet done */}
  <h2>Tasks To Do</h2>
  <ul>
    {notDoneTasks.map((todo, index) =>(
      <li key={index}>
        <input
        type="checkbox"
        checked={todo.done}
        onChange={() => toggleDone(index)}
        />
        <strong>{todo.title}</strong> - {todo.time}
        <p>{todo.description}</p>
        <button onClick={() => handleDeleteTodo(index)}>Delete</button>
      </li>
    ))}
  </ul>
  {/* section for completed tasks */}
  <h2>Completed Tasks</h2>
  <ul>
    {doneTasks.map((todo, index) => (
      <li key={index}>
        <input
        type="checkbox"
        checked={todo.done}
        onChange={() => toggleDone(index)}
        />
        <strong>{todo.title}</strong> - {todo.time}
        <p>{todo.description}</p>
        <button onClick={() => handleDeleteTodo(index)}>Delete</button>

      </li>
    ))}
  </ul>

    </div>
  );
}

export default App;
