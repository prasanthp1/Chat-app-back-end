import React, { useContext, useState } from "react";
import { IoMdClose } from "react-icons/io";
import axiosInstance from "../Boot/axios";
import apiServices from "../ApiServices.js";
import { useNavigate } from "react-router";
import { commonContext } from "../context/CommonProvider.jsx";

const RegisterPage = () => {
  const { uploadFile } = useContext(commonContext) ?? {};
  const navigate = useNavigate();
  const [data, setData] = useState({
    name: "",
    email: "",
    password: "",
    profile_pic: "",
  });
  const [image, setImage] = useState(null);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setData((prev) => {
      return {
        ...prev,
        [name]: value,
      };
    });
  };
  const handleImage = async (e) => {
    const image = e.target.files[0];
    setImage(image);
    const data = await uploadFile(image);
    setData((prev) => {
      return {
        ...prev,
        profile_pic: data?.url,
      };
    });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      const res = await axiosInstance({
        ...apiServices.register,
        data: {
          ...data,
        },
      });
      navigate("/login");
    } catch (err) {
      console.log(err);
    }
  };
  const handleRoute = () => {
    navigate("/login");
  };
  return (
    <section className="flex items-center justify-center my-2">
      <div className="bg-white w-full max-w-xl flex items-center p-6  rounded ">
        <div className="w-full">
          <p className="font-semibold text-lg text-green-800 text-md text-center">
            Register
          </p>
          <form onSubmit={handleSubmit}>
            <div className="grid gap-3 mt-3">
              <div className="grid gap-2  ">
                <label htmlFor="name">Name : </label>
                <input
                  type="text"
                  id="name"
                  name="name"
                  placeholder="Please enter name"
                  className="bg-blue-50 p-2 w-full rounded"
                  onChange={handleChange}
                />
              </div>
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
                <label htmlFor="uploadImage">
                  <div className="bg-gray-100   rounded h-20 flex items-center justify-center gap-2">
                    {image ? image?.name : "Upload Image"}
                    {image && (
                      <>
                        <button onClick={() => setImage(null)}>
                          <IoMdClose size={22} />
                        </button>
                      </>
                    )}
                  </div>
                  <input
                    type="file"
                    id="uploadImage"
                    className="hidden "
                    onChange={handleImage}
                  />
                </label>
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
                Already have account ?{" "}
                <span
                  onClick={handleRoute}
                  className="font-semibold  cursor-pointer"
                >
                  Login
                </span>
              </p>
            </div>
          </form>
        </div>
      </div>
    </section>
  );
};

export default RegisterPage;
