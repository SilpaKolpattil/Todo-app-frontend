import { useEffect, useState, useContext } from "react";
import axios from "../api/axiosConfig.js";
import Navbar from "../components/NavBar.jsx";
import TodoForm from "../components/TodoForm.jsx";
import TodoItem from "../components/TodoItem.jsx";
import { AuthContext } from "../context/AuthContext";

const TodoList = () => {
  const { user } = useContext(AuthContext);
  const [todos, setTodos] = useState([]);

  const fetchTodos = async () => {
    try {
      const res = await axios.get("/todos");
      setTodos(res.data);
    } catch (err) {
      console.log(err);
    }
  };

  const addTodo = async (task) => {
    try {
      const res = await axios.post("/todos", { task });
      setTodos([...todos, res.data]);
    } catch (err) {
      console.log(err);
    }
  };

  const toggleComplete = async (id) => {
    try {
      const todo = todos.find((t) => t._id === id);
      const res = await axios.put(`/todos/${id}`, { completed: !todo.completed });
      setTodos(todos.map((t) => (t._id === id ? res.data : t)));
    } catch (err) {
      console.log(err);
    }
  };

  const deleteTodo = async (id) => {
    try {
      await axios.delete(`/todos/${id}`);
      setTodos(todos.filter((t) => t._id !== id));
    } catch (err) {
      console.log(err);
    }
  };

  useEffect(() => {
    if (user) fetchTodos();
  }, [user]);

  return (
    <div>
      <Navbar />
      <div className="max-w-xl mx-auto mt-6">
        <TodoForm addTodo={addTodo} />
        {todos.map((todo) => (
          <TodoItem
            key={todo._id}
            todo={todo}
            toggleComplete={toggleComplete}
            deleteTodo={deleteTodo}
          />
        ))}
      </div>
    </div>
  );
};

export default TodoList;
