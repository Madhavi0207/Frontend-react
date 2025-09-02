import React, { useState, useEffect } from "react";
import axios from "axios";
import { useNavigate, useParams } from "react-router-dom";

const EditBook = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const [data, setData] = useState({
    bookName: "",
    bookPrice: "",
    isbnNumber: "",
    authorName: "",
    publishedAt: "",
    publication: "",
  });
  const [image, setImage] = useState(null);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setData({
      ...data,
      [name]: value,
    });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    const formData = new FormData();

    Object.entries(data).forEach(([key, value]) => {
      formData.append(key, value);
    });
    formData.append("image", image);

    const response = await axios.patch(
      "http://localhost:3000/book/" + id,
      formData
    );
    if (response.status === 200) {
      navigate("/book/" + id);
    } else {
      alert("Something went wrong");
    }
  };
  const fetchBook = async () => {
    const response = await axios.get("http://localhost:3000/book/" + id);
    if (response.status === 200) {
      setData(response.data.data);
    }
  };

  useEffect(() => {
    fetchBook();
  }, []);
  return (
    <div className="flex justify-center items-center min-h-screen bg-gray-100">
      <form
        onSubmit={handleSubmit}
        className="bg-white shadow-lg rounded-2xl p-8 w-full max-w-lg"
      >
        <h2 className="text-2xl font-bold mb-6 text-center text-gray-800">
          Edit book
        </h2>

        {/* Book Name */}
        <div className="mb-4">
          <label className="block mb-1 font-medium text-gray-700">
            Book Name
          </label>
          <input
            type="text"
            name="bookName"
            value={data.bookName}
            onChange={handleChange}
            required
            className="w-full border rounded-lg p-2 focus:ring-2 focus:ring-blue-500"
          />
        </div>

        {/* Book Price */}
        <div className="mb-4">
          <label className="block mb-1 font-medium text-gray-700">
            Price (Rs.)
          </label>
          <input
            type="number"
            name="bookPrice"
            value={data.bookPrice}
            onChange={handleChange}
            className="w-full border rounded-lg p-2 focus:ring-2 focus:ring-blue-500"
          />
        </div>

        {/* ISBN Number */}
        <div className="mb-4">
          <label className="block mb-1 font-medium text-gray-700">
            ISBN Number
          </label>
          <input
            type="number"
            name="isbnNumber"
            value={data.isbnNumber}
            onChange={handleChange}
            className="w-full border rounded-lg p-2 focus:ring-2 focus:ring-blue-500"
          />
        </div>

        {/* Author Name */}
        <div className="mb-4">
          <label className="block mb-1 font-medium text-gray-700">
            Author Name
          </label>
          <input
            type="text"
            name="authorName"
            value={data.authorName}
            onChange={handleChange}
            className="w-full border rounded-lg p-2 focus:ring-2 focus:ring-blue-500"
          />
        </div>

        {/* Published At */}
        <div className="mb-4">
          <label className="block mb-1 font-medium text-gray-700">
            Published Date
          </label>
          <input
            type="date"
            name="publishedAt"
            value={data.publishedAt}
            onChange={handleChange}
            className="w-full border rounded-lg p-2 focus:ring-2 focus:ring-blue-500"
          />
        </div>

        {/* Publication */}
        <div className="mb-4">
          <label className="block mb-1 font-medium text-gray-700">
            Publication
          </label>
          <input
            type="text"
            name="publication"
            value={data.publication}
            onChange={handleChange}
            className="w-full border rounded-lg p-2 focus:ring-2 focus:ring-blue-500"
          />
        </div>

        {/* Image Section */}
        <div className="mb-6">
          <label className="block mb-1 font-medium text-gray-700">
            Book Image
          </label>
          {/* Image URL input */}
          <input
            type="file"
            name="imageUrl"
            value={data.imageUrl}
            onChange={(e) => setImage(e.target.files[0])}
            placeholder="Paste image link here"
            className="w-full border rounded-lg p-2 focus:ring-2 focus:ring-blue-500 mb-3"
          />
        </div>

        {/* Submit Button */}
        <button
          type="submit"
          className="w-full bg-blue-600 text-white py-2 rounded-lg font-medium hover:bg-blue-700 transition"
        >
          Edit Book
        </button>
      </form>
    </div>
  );
};

export default EditBook;

//hosting
// hosting provider ley local code lai production ma rakhna dine bhayo. euta platform provide garxa
//address-----> domain > subdomain
// ex -> google.com bhaneko main domain ho bhaney news.google.com bhaneko chai google ko subdomain hunxa
//different types of hosting : vps(virtual private server) CPanel
//VPS : for free use: VERCEL, NETLIFY, GITHUB---> frontend , premium: Linode, digitalocean
