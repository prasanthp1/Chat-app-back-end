import React, { useEffect, useState } from "react";
import { ImSearch } from "react-icons/im";
import axiosInstance from "../Boot/axios";
import apiServices from "../ApiServices";
import AvatarCon from "./AvatarCon";
import { useNavigate } from "react-router";

const SearchComponent = ({ close }) => {
  const [search, setSearch] = useState("");
  const [userData, setUserDate] = useState([]);
  const navigate = useNavigate();
  useEffect(() => {
    handleSearch();
  }, [search]);
  const handleSearch = async () => {
    try {
      const res = await axiosInstance({
        ...apiServices.userSearch,
        data: {
          search: search,
        },
      });
      setUserDate(res.data.data);
    } catch (er) {
      console.log(er);
    }
  };
  const handleClickUser = (data) => {
    navigate(`/${data._id}`);
    close();
  };
  return (
    <section className="fixed top-0 bottom-0 left-0 right-0  bg-gray-800/35 z-10">
      <div className="bg-white p-2 w-full max-w-xl mx-auto mt-10 p-4">
        <div className="flex items-center  justify-center ">
          <input
            type="text"
            placeholder="Search user by name, email"
            className="w-full p-2 outline-none bg-blue-50  rounded "
            onChange={(val) => setSearch(val.target.value)}
          />
          <ImSearch size={22} />
        </div>
      </div>
      <div className="bg-white p-2 w-full max-w-xl mx-auto mt-2 p-4 flex flex-col gap-4 ">
        {userData.length > 0 &&
          userData.map((ele, index) => {
            return (
              <div
                key={index}
                onClick={() => handleClickUser(ele)}
                className="flex items-center gap-5 border border-transparent border-b-slate-100 lg:p-3 p-2 hover:border hover:border-blue-400 hover:rounded-xl"
              >
                <div>
                  <AvatarCon name={ele.name} id={ele?._id} />
                </div>
                <div className="">
                  <p>{ele.name}</p>
                  <p className="text-xs">{ele.email}</p>
                </div>
              </div>
            );
          })}
      </div>
    </section>
  );
};

export default SearchComponent;
