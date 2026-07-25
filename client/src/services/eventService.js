import API from "../api/axios";

export const getEvents = () => API.get("/events");

export const addEvent = (data) =>
  API.post("/events", data);

export const deleteEvent = (id) =>
  API.delete(`/events/${id}`);