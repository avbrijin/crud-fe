import { useState } from "react";

import "./App.css";
import { Route, Routes } from "react-router-dom";
import Todo from "./pages/Todo";

function App() {
  return (
    <>
      <Routes>
        <Route path="/" element={<Todo />}></Route>
      </Routes>
    </>
  );
}

export default App;
