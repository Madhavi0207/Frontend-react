import React from "react";
import { Link } from "react-router-dom";

const Card = ({ book }) => {
  // const navigate = useNavigate();
  return (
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
          This book is the first book, you can read in this section.This is very
          fun book , liked by everyone. thank you
        </p>
        <button
          href="#"
          className="inline-flex items-center px-3 py-2 text-sm font-medium text-center text-white bg-blue-700 rounded-lg hover:bg-blue-800 focus:ring-4 focus:outline-none focus:ring-blue-300 dark:bg-blue-600 dark:hover:bg-blue-700 dark:focus:ring-blue-800"
          /*   onClick={() => navigate("/book")} */
        >
          <Link to={`/book/${book._id}`}>See More</Link>
          <svg
            className="rtl:rotate-180 w-3.5 h-3.5 ms-2"
            aria-hidden="true"
            xmlns="http://www.w3.org/2000/svg"
            fill="none"
            viewBox="0 0 14 10"
          >
            <path
              stroke="currentColor"
              strokeLinecap="round"
              strokeLinejoin="round"
              strokeWidth={2}
              d="M1 5h12m0 0L9 1m4 4L9 9"
            />
          </svg>
        </button>
      </div>
    </div>
  );
};

export default Card;
