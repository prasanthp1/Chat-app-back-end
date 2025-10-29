const apiServices = {
  register: {
    method: "post",
    url: "/api/user/register",
  },
  login: {
    method: "post",
    url: "/api/user/login",
  },
  getUserDetail: {
    method: "get",
    url: "/api/user/getUserDetail",
  },
  userSearch: {
    method: "post",
    url: "/api/search/search-users",
  },
};

export default apiServices;
