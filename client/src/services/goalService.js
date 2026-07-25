import API from "../api/axios";

export const getGoals = () => API.get("/goals");

export const addGoal = (text) =>
  API.post("/goals", { text });

export const toggleGoal = (id) =>
  API.put(`/goals/${id}`);

export const deleteGoal = (id) =>
  API.delete(`/goals/${id}`);