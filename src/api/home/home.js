import axios from "axios";

export const getAllProducts = async () => {
  const res = await axios.get(
    "https://khaled291039-mern-express.onrender.com/api/product/all"
  );
  return res;
};
