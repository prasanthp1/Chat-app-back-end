import React, { useContext, useEffect, useRef, useState } from "react";
import { useSelector } from "react-redux";
import { useParams } from "react-router";
import AvatarCon from "./AvatarCon.jsx";
import { BsThreeDotsVertical } from "react-icons/bs";
import { IoAddOutline } from "react-icons/io5";
import { IoIosVideocam } from "react-icons/io";
import { FaRegImage } from "react-icons/fa";
import { commonContext } from "../context/CommonProvider.jsx";
import { IoMdCloseCircle } from "react-icons/io";
import { IoMdSend } from "react-icons/io";
import wallpaper from "../assets/wallapaper.jpeg";
import moment from "moment";
const MessageContainer = () => {
  const { uploadFile } = useContext(commonContext) ?? {};
  const params = useParams();
  const user = useSelector((state) => state.user.user);
  const [showFileUpload, setShowFileUpload] = useState(false);

  const [sendUser, setSendUser] = useState(null);
  const [message, setMessage] = useState({
    text: "",
    image_url: "",
    video_url: "",
  });
  const messageRef = useRef(null);
  const [allmessage, setAllMessage] = useState([]);
  // http://res.cloudinary.com/dki0ohcdn/image/upload/v1758392493/pfteojkem410tmmgrclx.jpg
  // https://res.cloudinary.com/dki0ohcdn/video/upload/v1758393501/efrieqiwdwebyxayvs8u.mp4
  const socketInstance = useSelector((state) => state.allUsers.socketInstance);
  useEffect(() => {
    console.log("message Page");
    if (socketInstance && user?._id) {
      socketInstance.emit("priviesMessage", {
        sender: user?._id,
        receiver: params?.id,
      });

      socketInstance.emit("messagePage", params?.id);
    }
    socketInstance?.on("allPreviousMessages", (payload) => {
      setAllMessage(payload?.message);
    });
    socketInstance.on("newMessage", (payload) => {
      console.log("newMessage", payload);
      setAllMessage(payload?.message);
    });
    socketInstance.on("userDetail", (payload) => {
      console.log("pay", payload);
      setSendUser(payload);
    });

    return () => {
      socketInstance.off("userDetail");
      socketInstance.off("newMessage");
    };
  }, [socketInstance, params?.id, user]);
  // Scroll to bottom whenever allmessage changes
  useEffect(() => {
    messageRef?.current?.scrollIntoView({ behavior: "smooth", block: "end" });
  }, [allmessage]);
  const handleVideoChange = async (e) => {
    const image = e.target.files[0];
    const data = await uploadFile(image);
    setMessage((prev) => {
      return {
        ...prev,
        video_url: data?.url,
      };
    });
    setShowFileUpload(false);
  };
  const formateTime = (time) => {
    return moment(time).format("LT");
  };
  const handleImageChange = async (e) => {
    const image = e.target.files[0];
    console.log("------->",image)
    const data = await uploadFile(image);
    setMessage((prev) => {
      return {
        ...prev,
        image_url: data?.url,
      };
    });
    setShowFileUpload(false);
  };
  const handleImageClear = () => {
    setMessage((prev) => {
      return {
        ...prev,
        image_url: "",
      };
    });
  };
  const handleVideoClear = () => {
    setMessage((prev) => {
      return {
        ...prev,
        video_url: "",
      };
    });
  };

  const handleSendMessage = (e) => {
    e.preventDefault();
    if (message?.text || message?.video_url || message?.image_url) {
      if (socketInstance) {
        const inputData = {
          ...message,
          sender: user?._id,
          receiver: params?.id,
        };
        socketInstance.emit("message", inputData);
        setMessage({
          text: "",
          image_url: "",
          video_url: "",
        });
        setShowFileUpload(false);
      }
    }
  };
  const handleChangeInput = (e) => {
    const { value } = e.target;

    setMessage((prev) => {
      return {
        ...prev,
        text: value,
      };
    });
  };
  return (
    <>
      <header className="bg-white shadow h-18 px-3 flex items-center justify-between  ">
        {sendUser && (
          <>
            <div className="flex items-center gap-4">
              <AvatarCon name={sendUser.name} id={sendUser?.id} />
              <div>
                <p className="font-semibold">{sendUser.name}</p>
                <p
                  className={`text-xs font-semibold ${
                    sendUser.isOnline ? "text-green-800" : "text-slate-400"
                  }`}
                >
                  {sendUser.isOnline ? "online" : "offline"}
                </p>
              </div>
            </div>
            <button>
              <BsThreeDotsVertical />
            </button>
          </>
        )}
      </header>
      <section
        className="h-[calc(100vh-130px)] bg-slate-200 relative  bg-no-repeat bg-cover  bg-center overflow-y-scroll scroll-bar"
        style={{
          background: `url(${wallpaper})`,
          backgroundSize: "cover",
          backgroundPosition: "center",
        }}
      >
        {allmessage?.length > 0 && (
          <div className="flex flex-col gap-2 py-1">
            {allmessage.map((ele, index) => (
              <div
                key={index}
                className={`bg-white w-fit mx-2  ${
                  ele?.sendBy == user?.id ? "ml-auto" : ""
                }`}
              >
                {ele?.text && (
                  <p className="mx-1 rounded-[10px] ">{ele.text}</p>
                )}
                {ele?.image_url && <img src={ele?.image_url} width="280xp" />}
                {ele?.video_url && (
                  <video src={ele?.video_url} width="280px" controls />
                )}
                <p className=" text-[11px] text-slate-600 w-fit ml-auto">
                  {formateTime(ele?.createdAt)}
                </p>
              </div>
            ))}
            <div ref={messageRef}></div>
          </div>
        )}

        {message?.image_url && (
          <div className="absolute top-0 bottom-0 left-0 right-0 flex items-center justify-center bg-blue-500/10">
            <div className="relative w-full bg-white max-w-sm shadow min-h-80 rounded-xl flex items-center justify-center overflow-hidden">
              <button
                onClick={() => handleImageClear}
                className="absolute top-2 right-2 text-2xl text-gray-600 hover:text-red-500 "
              >
                <IoMdCloseCircle />
              </button>

              <img
                src={message?.image_url}
                alt=""
                className="rounded-t-xl overflow-hidden "
                width={200}
              />
            </div>
          </div>
        )}
        {message?.video_url && (
          <div className="absolute top-0 bottom-0 left-0 right-0 flex items-center justify-center bg-blue-500/10">
            <div className="relative w-full bg-white max-w-md shadow min-h-80 rounded-xl flex items-center justify-center overflow-hidden ">
              <button
                onClick={() => handleVideoClear}
                className="absolute top-2 right-2 text-2xl text-gray-600 hover:text-red-500"
              >
                <IoMdCloseCircle />
              </button>

              <video
                src={message?.video_url}
                controls
                width={200}
                className="w-full p-2"
              />
            </div>
          </div>
        )}
      </section>
      <section className="h-14 -full bg-white flex items-center px-1 pr-3">
        <div className="flex item-center bg-green-800 text-white rounded-full p-1 relative">
          <button onClick={() => setShowFileUpload(!showFileUpload)}>
            <IoAddOutline size={28} />
          </button>

          {showFileUpload && (
            <div className="bg-white shadow absolute bottom-10 p-4 flex flex-col gap-3 item-center rounded">
              <label htmlFor="imageId" className="flex items-center gap-2">
                <p className="text-blue-500">
                  <FaRegImage size={23} />
                </p>
                <p className="text-black">Image</p>
              </label>
              <label htmlFor="videoId" className="flex items-center gap-2">
                <p className="text-purple-500">
                  <IoIosVideocam size={23} />
                </p>
                <p className="text-black text-sm ">Video</p>
              </label>
              <input
                type="file"
                id="imageId"
                className="hidden"
                onChange={handleImageChange}
              />
              <input
                type="file"
                id="videoId"
                className="hidden"
                onChange={handleVideoChange}
              />
            </div>
          )}
        </div>
        <form
          onSubmit={handleSendMessage}
          className="h-full w-full flex items-center  px-2 py-1"
        >
          <input
            type="text"
            placeholder="Please text something ..."
            className="h-full w-full outline-none bg-blue-50 rounded-full px-2"
            onChange={handleChangeInput}
          />

          <button type="submit">
            <IoMdSend size={28} />
          </button>
        </form>
      </section>
    </>
  );
};

export default MessageContainer;
