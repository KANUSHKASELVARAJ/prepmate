import API from "../api/axios";

const token = localStorage.getItem("token");

const config = {
  headers: {
    Authorization: `Bearer ${token}`,
  },
};

export const getDashboard = () => {
  return API.get("/dashboard", config);
};

export const updateDashboard = (data) => {
  return API.put("/dashboard", data, config);
};