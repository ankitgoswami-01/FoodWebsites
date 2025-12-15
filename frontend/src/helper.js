import axios from "axios";

export const axiosApiInstance = axios.create({
  baseURL: "http://localhost:5000",
});



export const titleToSlug = (title = "") => {
  return title
    .trim()
    .toLowerCase()
    .replace(/'/g, "")       
    .replace(/\s+/g, "-");   
};
