import { useEffect } from "react";
import { useDispatch, useSelector } from "react-redux";

import {
  getProducts,
} from "../redux/productSlice";

import Navbar from "../components/Navbar";
import { Link } from "react-router-dom";

const Products = () => {
  const dispatch =
    useDispatch();

  const {
    products,
    loading,
  } = useSelector(
    (state) => state.product
  );

  const user = JSON.parse(
    localStorage.getItem("user")
  );

  useEffect(() => {
    dispatch(getProducts());
  }, [dispatch]);

  return (
    <>
      <Navbar />

      <div className="container mx-auto p-5">

        <div className="flex justify-between mb-5">
          <h2 className="text-3xl font-bold">
            Books
          </h2>

          {user?.role ===
            "admin" && (
            <Link
              to="/create-product"
              className="bg-green-600 text-white px-4 py-2 rounded"
            >
              Add Book
            </Link>
          )}
        </div>

        {loading ? (
          <h2>
            Loading...
          </h2>
        ) : (
          <div className="grid md:grid-cols-3 gap-5">

            {products?.map(
              (product) => (
                <div
                  key={
                    product._id
                  }
                  className="border rounded shadow p-4"
                >
                  <img
                    src={`http://localhost:5000/uploads/${product.image}`}
                    alt={
                      product.bookName
                    }
                    className="w-full h-60 object-cover"
                  />

                  <h3 className="text-xl font-bold mt-3">
                    {
                      product.bookName
                    }
                  </h3>

                  <p className="text-green-700 font-bold mt-2">
                    ₹
                    {
                      product.price
                    }
                  </p>
                </div>
              )
            )}
          </div>
        )}
      </div>
    </>
  );
};

export default Products;