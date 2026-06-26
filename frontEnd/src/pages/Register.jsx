import { useState } from "react";
import {
  Link,
  useNavigate,
} from "react-router-dom";
import { useDispatch, useSelector } from "react-redux";
import { registerUser } from "../redux/authSlice";

const Register = () => {
  const dispatch = useDispatch();
  const navigate = useNavigate();

  const { loading, error } =
    useSelector(
      (state) => state.auth
    );

  const [formData, setFormData] =
    useState({
      name: "",
      email: "",
      password: "",
      role: "user",
    });

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]:
        e.target.value,
    });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    const result =
      await dispatch(
        registerUser(
          formData
        )
      );

    if (
      result.meta
        .requestStatus ===
      "fulfilled"
    ) {
      alert(
        "Registration Successful"
      );

      navigate("/");
    }
  };

  return (
    <div className="min-h-screen flex justify-center items-center bg-gray-100">
      <div className="bg-white shadow-lg p-8 rounded-lg w-96">
        <h2 className="text-3xl font-bold text-center mb-6">
          Register
        </h2>

        {error && (
          <p className="text-red-500 mb-3">
            {error}
          </p>
        )}

        <form
          onSubmit={handleSubmit}
        >
          <input
            type="text"
            name="name"
            placeholder="Name"
            className="border p-3 w-full mb-4 rounded"
            value={
              formData.name
            }
            onChange={
              handleChange
            }
            required
          />

          <input
            type="email"
            name="email"
            placeholder="Email"
            className="border p-3 w-full mb-4 rounded"
            value={
              formData.email
            }
            onChange={
              handleChange
            }
            required
          />

          <input
            type="password"
            name="password"
            placeholder="Password"
            className="border p-3 w-full mb-4 rounded"
            value={
              formData.password
            }
            onChange={
              handleChange
            }
            required
          />

          <select
            name="role"
            className="border p-3 w-full mb-4 rounded"
            value={
              formData.role
            }
            onChange={
              handleChange
            }
          >
            <option value="user">
              User
            </option>
            <option value="admin">
              Admin
            </option>
          </select>

          <button
            type="submit"
            disabled={loading}
            className="bg-green-600 text-white w-full p-3 rounded"
          >
            {loading
              ? "Registering..."
              : "Register"}
          </button>
        </form>

        <p className="mt-4 text-center">
          Already have an account?
          <Link
            to="/"
            className="text-blue-600 ml-2"
          >
            Login
          </Link>
        </p>
      </div>
    </div>
  );
};

export default Register;