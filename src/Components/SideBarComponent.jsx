import React, { useEffect, useState } from "react";
import { FaRocketchat } from "react-icons/fa";
import { TiUserAdd } from "react-icons/ti";
import { FaRegUserCircle } from "react-icons/fa";
import { BiLogOut } from "react-icons/bi";
import { MdArrowOutward } from "react-icons/md";
import SearchComponent from "./SearchComponent";
import { useSelector } from "react-redux";
import AvatarCon from "./AvatarCon";
import { FaImage } from "react-icons/fa";
import { FaVideo } from "react-icons/fa";
import { useNavigate } from "react-router";

const SideBarComponent = () => {
  const socketInstance = useSelector((state) => state.allUsers.socketInstance);
  const user = useSelector((state) => state.user.user);
  const [allUsers, setAllUser] = useState([]);
  const navigate = useNavigate();
  const [showSearch, setShowSearch] = useState(false);
  useEffect(() => {
    console.log("sidebar", user?._id);
    if (socketInstance && user?._id) {
      console.log("inside", socketInstance);
      socketInstance.emit("sideBar", user?._id);
    }
    socketInstance?.on("allConversation", (payload) => {
      console.log("---payload", payload);
      const allMessagedUser = payload.map((ele) => {
        if (ele?.sender?._id == ele?.receiver) {
          return {
            ...ele,
            userDetails: ele.sender,
          };
        } else if (ele?.receiver?._id != user._id) {
          return {
            ...ele,
            userDetails: ele?.receiver,
          };
        } else {
          return {
            ...ele,
            userDetails: ele?.sender,
          };
        }
      });
      setAllUser(allMessagedUser);
      console.log(allMessagedUser);
    });
    return () => {
      socketInstance?.off("allConversation");
    };
  }, [socketInstance, user]);
  const handleRoute = (payload) => {
    navigate(`/${payload?.receiver?._id}`);
  };
  return (
    <div className=" h-full w-full grid grid-cols-[52px_1fr]">
      <div className="w-12 bg-slate-100 h-full rounded-tr-lg rounded-br-lg text-slate-700 pt-10 flex flex-col justify-between">
        <div>
          <div
            title="chat"
            className="w-12 h-12 hover:bg-slate-200 flex items-center  justify-center"
          >
            <FaRocketchat size={25} />
          </div>
          <div
            title="link-user"
            className="w-12 h-12 hover:bg-slate-200 flex items-center  justify-center"
            onClick={() => setShowSearch(true)}
          >
            <TiUserAdd size={25} />
          </div>
        </div>
        <div>
          <div
            title="user"
            className="w-12 h-12 hover:bg-slate-200 flex items-center  justify-center"
          >
            <FaRegUserCircle size={25} />
          </div>
          <div
            title="logout"
            className="w-12 h-12 hover:bg-slate-200 flex items-center  justify-center"
          >
            <BiLogOut size={25} />
          </div>
        </div>
      </div>
      <div className="bg-white">
        <p className="h-14  p-4  text-lg font-semibold ">Message</p>
        <div className="h-[0.5px] bg-slate-100"></div>
        <div className=" h-[calc(100vh-60px)]   overflow-hidden overflow-y-auto scrollbar">
          {allUsers.length === 0 && (
            <div className="flex flex-col items-center justify-center p-4 bg-slate-50 mt-10 text-slate-500 ">
              <MdArrowOutward size={22} />
              <p>Explore users to chat</p>
            </div>
          )}
          {allUsers.length > 0 && (
            <div className="flex flex-col gap-4 justify-center p-1 ">
              {allUsers.map((ele, index) => (
                <div key={index}>
                  <div
                    onClick={() => handleRoute(ele)}
                    className=" border-b border-slate-200 pb-1 flex gap-2  hover:border-b-green-500"
                  >
                    <div>
                      <AvatarCon
                        name={ele?.userDetails?.name}
                        id={ele?.userDetails?._id}
                      />
                    </div>

                    <div className="w-full">
                      <p className="text-base text-ellipsis line-clamp-1">
                        {ele?.userDetails?.name}
                      </p>
                      <div className="flex items-center justify-between">
                        <div>
                          {ele?.lastMessage?.image_url && (
                            <FaImage size={"12px"} />
                          )}
                          {ele?.lastMessage?.video_url && (
                            <FaVideo size={"12px"} />
                          )}
                          <p className="text-xs text-ellipsis line-clamp-1">
                            {ele?.lastMessage?.text}
                          </p>
                        </div>
                        <div className="h-8 w-8 bg-green-500 rounded-full ml-auto flex items-center justify-center">
                          <p className="text-sm font-semibold text-white">
                            {ele?.unseenMsgCount}
                          </p>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>
      </div>
      {showSearch && <SearchComponent close={() => setShowSearch(false)} />}
    </div>
  );
};

export default SideBarComponent;
