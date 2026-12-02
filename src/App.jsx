import { useEffect, useState } from "react";
import { Navigate, Route, Routes } from "react-router-dom";
import Add from "./screens/Add/Add.jsx";
import Edit from "./screens/Edit/Edit.jsx";
import Home from "./screens/Home/Home.jsx";
import Login from "./screens/Login/Login.jsx";
import Profile from "./screens/Profile/Profile.jsx";
import Register from "./screens/Register/Register.jsx";

function App() {
  const [tasks, setTasks] = useState(() => {
    const tasked = localStorage.getItem("tasks");
    return tasked ? JSON.parse(tasked) : [];
  });
  console.log(tasks, "tasks");
  const [users, setUsers] = useState(() => {
    const saved = localStorage.getItem("users");
    return saved ? JSON.parse(saved) : [];
  });

  const [isLoggedIn, setIsLoggedIn] = useState(() => {
    const loggedIn = localStorage.getItem("isLoggedIn");
    return loggedIn ? JSON.parse(loggedIn) : false;
  });
  console.log(typeof isLoggedIn, "isLoggedIn");
  const handleCompleteTask = (clickedIndex) => {
    setTasks((pre) =>
      pre.map((task, index) =>
        index === clickedIndex
          ? {
              ...task,
              status: task.status === "completed" ? "onGoing" : "completed",
            }
          : task,
      ),
    );
  };
  const handleDelete = (indexToDelete) => {
    setTasks((pre) => pre.filter((_, index) => index !== indexToDelete));
  };

  useEffect(() => {
    console.log("started");
    localStorage.setItem("tasks", JSON.stringify(tasks));
    console.log("ended");
  }, [tasks]);

  useEffect(() => {
    console.log("started");
    localStorage.setItem("users", JSON.stringify(users));
    console.log("ended");
  }, [users]);

  return (
    <Routes>
      <Route
        path="/"
        element={
          isLoggedIn ? (
            <Home
              tasks={tasks}
              onCompleteTask={handleCompleteTask}
              onDeleteTask={handleDelete}
            />
          ) : (
            <Navigate to="/register" />
          )
        }
      />
      <Route
        path="/add"
        element={
          isLoggedIn ? (
            <Add tasks={tasks} setTasks={setTasks} />
          ) : (
            <Navigate to="/register" />
          )
        }
      />
      <Route
        path="/edit/:id"
        element={
          isLoggedIn ? (
            <Edit tasks={tasks} setTasks={setTasks} />
          ) : (
            <Navigate to="/register" />
          )
        }
      />
      <Route
        path="/register"
        element={
          <Register
            users={users}
            setUsers={setUsers}
            isLoggedIn={isLoggedIn}
            setIsLoggedIn={setIsLoggedIn}
          />
        }
      />
      <Route path="/login" element={<Login />} />
      <Route
        path="/profile"
        element={
          isLoggedIn ? (
            <Profile tasks={tasks} setIsLoggedIn={setIsLoggedIn} />
          ) : (
            <Navigate to="/register" />
          )
        }
      />
    </Routes>
  );
}
export default App;
