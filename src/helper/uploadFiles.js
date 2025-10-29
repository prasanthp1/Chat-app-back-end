const uploadFiles = async (file, folderName) => {
  try {
    const formData = new FormData();
    console.log("files",file)
    formData.append("file", file);
    formData.append("upload_preset", folderName);
    console.log("=====>",formData)
    for(let [key, value] of formData.entries())
    {
       console.log(key,value)
    }
    const res = await fetch(
      `https://api.cloudinary.com/v1_1/${
        import.meta.env.VITE_CLOUD_NAME
      }/auto/upload`,
      {
        method: "POST",
        body: formData,
      }
    );
    const data = await res.json();
    return data;
  } catch (err) {
    console.log(err);
  }
};

export default uploadFiles;
