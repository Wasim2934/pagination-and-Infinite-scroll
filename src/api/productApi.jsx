import axios from "axios";

export const getAllProducts = async (limit, page) => {
  try {
    // console.log("page params -> ", pageParams);
    let res = await axios.get(
      `https://dummyjson.com/products?limit=${limit}&skip=${page * limit}`
    );
    return res.data;
  } catch (error) {
    console.log("Error in api", error);
  }
};
