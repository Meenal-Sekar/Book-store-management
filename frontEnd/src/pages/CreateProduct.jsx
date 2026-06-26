import { useState } from "react";
import { useNavigate } from "react-router-dom";
import API from "../services/api";
import Navbar from "../components/Navbar";

const CreateProduct = () => 
  {
  const navigate = useNavigate();

  const [bookName, setBookName] = useState("");
  const [price, setPrice] = useState("");
  const [image, setImage] = useState(null);

  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  const handleSubmit = async (e) => {
  e.preventDefault();

  console.log("BOOK:", bookName);
  console.log("PRICE:", price);
  console.log("IMAGE:", image);
  console.log("TOKEN:", localStorage.getItem("token"));

  try {
    const formData = new FormData();
    formData.append("bookName", bookName);
    formData.append("price", price);
    formData.append("image", image);

    const res = await API.post("/products", formData, {
      headers: {
        "Content-Type": "multipart/form-data",
      },
    });

    console.log("SUCCESS:", res.data);

    alert("Book Added Successfully");
    navigate("/products");
  } catch (err) {
  console.log("FULL ERROR:", err);
  console.log("SERVER RESPONSE:", err.response);

  alert(
    err.response?.data?.message ||
    err.message ||
    "Error Creating Product"
  );
}
};
  return (
    <>
      <Navbar />

      <div className="min-h-screen flex justify-center items-center bg-gray-100">
        <div className="w-full max-w-lg bg-white shadow-lg rounded-lg p-6">

          <h2 className="text-2xl font-bold mb-5 text-center">
            Add Book
          </h2>

          {error && (
            <div className="bg-red-100 text-red-600 p-2 mb-3 rounded text-center">
              {error}
            </div>
          )}

          <form onSubmit={handleSubmit}>

            {/* Book Name */}
            <input
              type="text"
              placeholder="Book Name"
              className="border p-3 w-full mb-4 rounded"
              value={bookName}
              onChange={(e) =>
                setBookName(e.target.value)
              }
            />

            {/* Price */}
            <input
              type="number"
              placeholder="Price"
              className="border p-3 w-full mb-4 rounded"
              value={price}
              onChange={(e) =>
                setPrice(e.target.value)
              }
            />

            {/* Image */}
            <input
              type="file"
              className="border p-3 w-full mb-4 rounded"
              accept="image/*"
              onChange={(e) =>
                setImage(e.target.files[0])
              }
            />

            {/* Submit Button */}
            <button
              type="submit"
              disabled={loading}
              className="bg-blue-600 text-white w-full p-3 rounded hover:bg-blue-700"
            >
              {loading ? "Adding..." : "Add Book"}
            </button>

          </form>
        </div>
      </div>
    </>
  );
};

export default CreateProduct;