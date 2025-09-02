import React from "react";
import { BrowserRouter, Routes, Route } from "react-router-dom";
import Home from "./pages/home/Home";
import SingleBook from "./pages/component/SingleBook";
import AddBook from "./pages/addBook/AddBook";
import EditBook from "./pages/editBook/EditBook";

const App = () => {
  return (
    <div>
      <BrowserRouter>
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/addBook" element={<AddBook />} />
          <Route path="/book/:id" element={<SingleBook />} />
          <Route path="/editbook/:id" element={<EditBook />} />
        </Routes>
      </BrowserRouter>
    </div>
  );
};

export default App;
