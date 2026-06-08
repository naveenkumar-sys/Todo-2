import React, { useState } from 'react';
import { BrowserRouter, Route, Routes } from 'react-router-dom';
import Home from './Pages/Home';
import Model from './components/Model';

const App = () => {
  const [todos, setTodos] = useState(() => {
    const savedTodos = localStorage.getItem("todos");
    return savedTodos ? JSON.parse(savedTodos) : [];

  });  // getting the todos by og array of object and in this we used if todos have we return the todo other wise [] empty array
  // console.log(todos);

  return (
    <div>
      <BrowserRouter>
        <Routes>
          <Route path='/' element={<Home todos={todos} setTodos={setTodos} />} />
          <Route path='/model' element={<Model todos={todos} setTodos={setTodos} />} />
        </Routes>
      </BrowserRouter>
    </div>
  );
};

export default App;