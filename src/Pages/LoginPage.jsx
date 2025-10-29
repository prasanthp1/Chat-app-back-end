import React from "react";
import axiosInstance from "../Boot/axios";
import apiServices from "../ApiServices";
import { useState } from "react";
import { useNavigate } from "react-router";

const LoginPage = () => {
  const navigate = useNavigate();
  const [data, setData] = useState({
    email: "",
    password: "",
  });
  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      const res = await axiosInstance({
        ...apiServices.login,
        data: {
          ...data,
        },
      });
      localStorage.setItem("accessToken", res?.data?.accessToken);
      navigate("/")
    } catch (err) {
      console.log(err);
    }
  };
  const handleRoute = () => {
    navigate("/register");
  };
  const handleChange = (e) => {
    const { name, value } = e.target;
    setData((prev) => {
      return {
        ...prev,
        [name]: value,
      };
    });
    console.log(data);
  };
  return (
    <section className="flex items-center justify-center my-2">
      <div className="bg-white w-full max-w-xl flex items-center p-6  rounded ">
        <div className="w-full">
          <p className="font-semibold text-lg text-green-800 text-md text-center">
            Login
          </p>
          <form onSubmit={handleSubmit}>
            <div className="grid gap-3 mt-3">
              <div className="grid gap-2 ">
                <label htmlFor="email">Email : </label>
                <input
                  type="email"
                  id="email"
                  name="email"
                  placeholder="Please enter email"
                  className="bg-blue-50 p-2 w-full rounded"
                  onChange={handleChange}
                />
              </div>
              <div className="grid gap-2  ">
                <label htmlFor="password">Password : </label>
                <input
                  type="password"
                  id="password"
                  name="password"
                  placeholder="Please enter password"
                  className="bg-blue-50 p-2 w-full rounded"
                  onChange={handleChange}
                />
              </div>

              <div className="grid gap-2 ">
                <button
                  type="submit"
                  className="bg-green-800 text-white p-2 rounded hover:bg-blue-200 hover:text-blue-800  hover:font-semibold "
                >
                  Register
                </button>
              </div>
              <p className="text-center">
                New User ?
                <span
                  onClick={handleRoute}
                  className="font-semibold  cursor-pointer"
                >
                  Register
                </span>
              </p>
            </div>
          </form>
        </div>
      </div>
    </section>
  );
};

export default LoginPage;
