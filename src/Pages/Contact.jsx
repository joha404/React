import React, { useEffect, useState } from "react";
import { getAllProducts } from "../api/home/home";

export default function Contact() {
  const [loading, SetLoading] = useState(false);
  const [data, setData] = useState([]);

  const fetchData = async () => {
    try {
      SetLoading(true);
      const res = await getAllProducts();
      console.log(res?.data?.data);
      setData(res?.data?.data);
      SetLoading(false);
    } catch (error) {
      console.log(error);
      SetLoading(false);
    }
  };
  useEffect(() => {
    fetchData();
  }, []);

  return (
    <div>
      {loading && (
        <div>
          {" "}
          <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 300 150">
            <path
              fill="none"
              stroke="#FF156D"
              stroke-width="6"
              stroke-linecap="round"
              stroke-dasharray="300 385"
              stroke-dashoffset="0"
              d="M275 75c0 31-27 50-50 50-58 0-92-100-150-100-28 0-50 22-50 50s23 50 50 50c58 0 92-100 150-100 24 0 50 19 50 50Z"
            >
              <animate
                attributeName="stroke-dashoffset"
                calcMode="spline"
                dur="2"
                values="685;-685"
                keySplines="0 0 1 1"
                repeatCount="indefinite"
              ></animate>
            </path>
          </svg>
        </div>
      )}
      {data?.map((item, index) => (
        <div
          key={index}
          style={{ border: "1px solid black", margin: "10px", padding: "10px" }}
        >
          <h3>{item?.title}</h3>
          <p>{item?.description}</p>
        </div>
      ))}
    </div>
  );
}
