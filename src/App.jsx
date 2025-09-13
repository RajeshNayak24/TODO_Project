import React, { useEffect, useState } from "react";
import Navbar from "./components/Navbar";
import { v4 as uuidv4 } from "uuid";
import { FaEdit } from "react-icons/fa";
import { MdDeleteForever } from "react-icons/md";

const App = () => {
  const [todo, setTodo] = useState("");
  const [todos, setTodos] = useState([]);
  const [showCompleted, setShowCompleted] = useState(true);

  const toggleCompleted = () => {
    setShowCompleted(!showCompleted);
  };

  useEffect(() => {
    let todoString = localStorage.getItem("todos");
    if (todoString) {
      const getls = JSON.parse(localStorage.getItem("todos"));
      setTodos(getls);
    }
  }, []);

  const savetoLocal = () => {
    localStorage.setItem("todos", JSON.stringify(todos));
  };

  const handleEdit = (e, id) => {
    let t = todos.filter((i) => i.id === id);
    setTodo(t[0].todo);
    let newTodos = todos.filter((item) => {
      return item.id != id;
    });
    setTodos(newTodos);
    console.log("updated sucessfully");
    savetoLocal();
  };

  const handleDelete = (e, id) => {
    let newTodos = todos.filter((item) => {
      return item.id != id;
    });
    setTodos(newTodos);
    console.log("deleted sucessfully");
    savetoLocal();
  };

  const handleAdd = () => {
    setTodos([...todos, { id: uuidv4(), todo, isCompleted: false }]);
    setTodo("");
    console.log(todos);
    savetoLocal();
  };

  const handleChange = (e) => {
    setTodo(e.target.value);
  };

  const handleCheckbox = (e) => {
    console.log("e,e.target", e, e.target);
    let id = e.target.name;
    console.log("id", id);

    let index = todos.findIndex((items) => {
      return items.id === id;
    });

    console.log("index", index);

    let newTodos = [...todos];
    newTodos[index].isCompleted = !newTodos[index].isCompleted;
    setTodos(newTodos);
    console.log(newTodos, todos);
    savetoLocal();
  };

  return (
    <>
      <Navbar />
      <div className="mx-3 md:container md:mx-auto my-5 rounded-xl p-5 bg-violet-200 min-h-[80vh] md:w-1/2">
        <h1 className="font-bold text-center text-xl">
          myTask-Manage all your Tasks
        </h1>
        <div className="addTodo my-5 flex flex-col gap-4">
          <h2 className="text-xl font-bold mx-3">Add Todos</h2>
          <input
            type="text"
            onChange={handleChange}
            value={todo}
            className="bg-white rounded-md mx-3 border w-full"
            placeholder="enter you task here...."
          />
          <button
            onClick={handleAdd}
            disabled={todo.length <= 5}
            className="bg-violet-800 p-2 py-1 rounded-md mx-3 hover:bg-violet-950 text-white text-sm  disabled:bg-violet-950 w-full "
          >
            Add
          </button>
        </div>
        <input
          className="my-4 mx-2"
          onChange={toggleCompleted}
          type="checkbox"
          checked={showCompleted}
          id="show"
        />
        <label htmlFor="show">show completed</label> <hr />
        <h2 className="text-xl font-bold mx-3">Your Todos</h2>
        {todos.length == 0 && <div>No Todos to display</div>}
        <div className="todos mx-3">
          {todos.map((items) => {
            return (
              (showCompleted || !items.isCompleted) && (
                <div key={items.id} className="todo flex justify-between my-3">
                  <div className="flex gap-4">
                    <input
                      onChange={handleCheckbox}
                      type="checkbox"
                      name={items.id}
                      checked={items.isCompleted}
                    />
                    <div className={items.isCompleted ? "line-through" : ""}>
                      {items.todo}
                    </div>
                  </div>
                  <div className="buttons flex h-full">
                    <button
                      onClick={(e) => {
                        handleEdit(e, items.id);
                      }}
                      className="bg-violet-800 p-3 py-1 rounded-xl hover:bg-violet-950 text-white text-sm mx-1"
                    >
                      <FaEdit />
                    </button>
                    <button
                      onClick={(e) => {
                        handleDelete(e, items.id);
                      }}
                      className="bg-violet-800 p-3 py-1 rounded-xl hover:bg-violet-950 text-white text-sm mx-1"
                    >
                      <MdDeleteForever />
                    </button>
                  </div>
                </div>
              )
            );
          })}
        </div>
      </div>
    </>
  );
};

export default App;
