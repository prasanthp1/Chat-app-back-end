import React, { useEffect, useState } from "react";
import { Outlet, useParams } from "react-router";
import apiServices from "../ApiServices";
import { useSelector, useDispatch } from "react-redux";
import { setUser } from "../store/user";
import axiosInstance from "../Boot/axios";
import SideBarComponent from "../Components/SideBarComponent";
import logo from "../assets/logo.svg";
import { io } from "socket.io-client";
import { setAllUsers, setSocketInstance } from "../store/allUser";

const Home = () => {
  const params = useParams();
  const user = useSelector((state) => state.user.user);
  const [baseItem, setBaseItem] = useState(false);
  const dispatch = useDispatch();
  const getUserDetail = async () => {
    try {
      const res = await axiosInstance({
        ...apiServices.getUserDetail,
      });
      dispatch(setUser(res.data.data));
    } catch (err) {
      console.log(err);
    }
  };
  useEffect(() => {
    getUserDetail();
  }, []);
  useEffect(() => {
    if (params?.id) {
      setBaseItem(true);
    } else {
      setBaseItem(false);
    }
  }, [params]);

  useEffect(() => {
    console.log("/Home");
    const socket = io(import.meta.env.VITE_API_URL, {
      auth: {
        token: localStorage.getItem("accessToken"),
      },
    });
    dispatch(setSocketInstance(socket));
    socket.on("user-data", (payload) => {
      dispatch(setUser(payload));
    });
    socket.on("onlineUsers", (payload) => {
      dispatch(setAllUsers(payload));
      console.log("onlineUsers", payload);
    });
    return () => {
      dispatch(setAllUsers([]));
      socket.disconnect();
    };
  }, []);

  return (
    <div className="grid lg:grid-cols-[320px_1fr] h-screen max-h-screen ">
      <section>
        <SideBarComponent />
      </section>
      {baseItem && (
        <section>
          <Outlet />
        </section>
      )}
      {!baseItem && (
        <div className="h-full w-full hidden lg:block">
          <div className="flex flex-col items-center  justify-center h-full pr-50">
            <img src={logo} alt="" width={100} height={100} />
            <p className="text-slate-500 text-xl">
              Select User to send message
            </p>
          </div>
        </div>
      )}
    </div>
  );
};

export default Home;
