import API from "./api";

export const fetchCategories = async () => {
  try {
    const res = await API.get("/categories");
    return res; // ✅ always return full response
  } catch (error) {
    console.error("API Error:", error);
    return null; // ✅ prevent crash
  }
};