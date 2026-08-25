import axios from "axios";

export const getAllProductsInfinite = async (limit, pageParams) => {
  try {
    let res = await axios.get(
      `https://dummyjson.com/products?limit=${limit}&skip=${pageParams}`
    );
    return res.data;
  } catch (error) {
    console.log("Error in api", error);
  }
};
