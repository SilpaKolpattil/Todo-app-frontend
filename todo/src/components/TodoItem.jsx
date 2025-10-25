const TodoItem = ({ todo, toggleComplete, deleteTodo }) => {
  return (
    <div className="flex justify-between items-center border p-2 mb-2 rounded">
      <div>
        <input
          type="checkbox"
          checked={todo.completed}
          onChange={() => toggleComplete(todo._id)}
          className="mr-2"
        />
        <span className={todo.completed ? "line-through" : ""}>{todo.task}</span>
      </div>
      <button
        onClick={() => deleteTodo(todo._id)}
        className="bg-red-500 text-white px-2 py-1 rounded"
      >
        Delete
      </button>
    </div>
  );
};

export default TodoItem;
