import axios from "axios";

const API_URL = "http://localhost:8080/api/companies";

export const getCompanies = () => {
  return axios.get(API_URL);
};

export const addCompany = (company) => {
  return axios.post(API_URL, company);
};

export const getCompanyById = (id) => {
  return axios.get(API_URL + "/" + id);
};

export const updateCompany = (id, company) => {
  return axios.put(API_URL + "/" + id, company);
};

export const deleteCompany = (id) => {
  return axios.delete(API_URL + "/" + id);
};