import React, { useEffect, useState } from "react";
import NavBar from "../component/NavBar";
import Card from "../component/Card";
import axios from "axios";

const Home = () => {
  const [books, setBooks] = useState([]);

  const fetchBooks = async () => {
    const response = await axios.get("http://localhost:3000/books");
    if (response.status === 200) {
      setBooks(response.data.data);
    }
  };
  useEffect(() => {
    fetchBooks();
  }, []);
  return (
    <>
      <NavBar />
      <div className="flex flex-wrap place-content-evenly m-5">
        {books.length > 0 &&
          books.map((book) => {
            return <Card book={book} key={book._id} />;
          })}
      </div>
    </>
  );
};

export default Home;
