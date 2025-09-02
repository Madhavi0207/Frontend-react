import React from "react";
import { useEffect, useState } from "react";
import { Link, Navigate, useParams } from "react-router-dom";
import axios from "axios";
import NavBar from "./NavBar";

const SingleBook = () => {
  const { id } = useParams();

  const [book, setBook] = useState([]);
  const fetchBook = async () => {
    const response = await axios.get(`http://localhost:3000/book/${id}`);
    if (response.status === 200) {
      setBook(response.data.data);
    }
  };
  useEffect(() => {
    fetchBook();
  }, []);
  const handleDelete = async () => {
    const confirmDelete = window.confirm(
      "Are you sure you want to delete this book?"
    );
    if (!confirmDelete) return;

    try {
      const response = await axios.delete(`http://localhost:3000/book/${id}`);
      if (response.status === 200) {
        alert("Book deleted successfully");
        Navigate("/"); // redirect to homepage
      }
    } catch (error) {
      console.error("Error deleting book:", error);
      alert("Something went wrong while deleting the book");
    }
  };
  return (
    <>
      <NavBar />

      <div className="max-w-sm bg-white border border-gray-200 rounded-lg shadow-sm dark:bg-gray-800 dark:border-gray-700 ml-5">
        <a href="#">
          <img
            className="rounded-t-lg"
            src={
              book.imageUrl
                ? book.imageUrl
                : "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQgCDuC4Al_s-FleQae4_M3LL79MybceL6BeA&s"
            }
          />
        </a>
        <div className="p-5">
          <a href="#">
            <h5 className="mb-2 text-2xl font-bold tracking-tight text-gray-900 dark:text-white">
              <div>{book.bookName}</div>
              <div> Rs. {book.bookPrice}</div>
              <div>{book.isbnNumber}</div>
              <div>{book.authorName}</div>
            </h5>
          </a>
          <p className="mb-3 font-normal text-gray-700 dark:text-gray-400">
            This book is the first book, you can read in this section.This is
            very fun book , liked by everyone. thank you
          </p>
          <Link to={`/editBook/${book._id}`}>
            <button
              className="inline-flex items-center px-3 py-2 text-sm font-medium text-center text-white bg-blue-700 rounded-lg hover:bg-blue-800 focus:ring-4 focus:outline-none focus:ring-blue-300 dark:bg-blue-600 dark:hover:bg-blue-700 dark:focus:ring-blue-800"
              /*   onClick={() => navigate("/book")} */
            >
              Edit Book
            </button>
          </Link>
        </div>
        <button
          onClick={handleDelete}
          className="px-6 py-3 bg-red-600 hover:bg-red-700 text-white rounded-lg shadow-md transition duration-200"
        >
          Delete
        </button>
      </div>
    </>
  );
};

export default SingleBook;
