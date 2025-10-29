import React from "react";
import { useSelector } from "react-redux";

const AvatarCon = ({ name, id }) => {
  const onlineUser = useSelector((state) => state.allUsers.allUsers);
  const bgColor = [
    "bg-blue-100",
    "bg-green-100",
    "bg-orange-100",
    "bg-gray-100",
    "bg-brown-100",
    "bg-yellow-100",
  ];
  const randomIndex = Math.floor(Math.random() * bgColor.length);
  const isOnline = onlineUser.includes(id);
  return (
    <div
      className={`relative w-13 h-13 rounded-full flex items-center justify-center ${bgColor[randomIndex]}`}
    >
      <p className="text-sm font-semibold">
        {name?.slice(0, 2)?.toUpperCase()}
      </p>
      {isOnline && (
        <div className="bg-green-700 p-1 rounded-full  absolute top-1 right-2"></div>
      )}
    </div>
  );
};

export default AvatarCon;
