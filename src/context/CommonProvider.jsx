import React, { createContext } from "react";
import uploadFiles from "../helper/uploadFiles";

// 1. Create context
export const commonContext = createContext(null);

// 2. Provider component
const CommonProvider = ({ children }) => {
  const uploadFile = async (payload) => {
    try {
      const res = await uploadFiles(payload, "chat-app-files");
      return res;
    } catch (err) {
      return err;
    }
  };

  return (
    <commonContext.Provider value={{ uploadFile }}>
      {children}
    </commonContext.Provider>
  );
};

// 3. Export provider (default) and context (named)
export default CommonProvider;
