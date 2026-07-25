import API from "../api/axios";

export const getActivities = () =>
  API.get("/activity");