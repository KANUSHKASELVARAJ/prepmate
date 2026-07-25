import api from "./api";


export const addCompany = (data) => {
  return api.post("/companies", data);
};



export const getCompanies = () => {
  return api.get("/companies");
};



export const updateCompany = (id, data) => {

  return api.put(
    `/companies/${id}`,
    data
  );

};



export const deleteCompany = (id) => {

  return api.delete(
    `/companies/${id}`
  );

};