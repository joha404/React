import { useEffect, useState } from "react";
import { getAllPosts } from "../api/home/home";

export default function Home() {
  const [isShowing, setIsShowing] = useState(false);
  const [loading, SetLoading] = useState(false);
  const [data, setData] = useState([]);

  const fetchData = async () => {
    try {
      SetLoading(true);
      const res = await getAllPosts();
      console.log(res.data);
      setData(res.data);
      SetLoading(false);
    } catch (error) {
      console.log(error);
      SetLoading(false);
    }
  };
  useEffect(() => {
    fetchData();
  }, []);

  const nameShowing = () => {
    setIsShowing(true);
    console.log("Button clicked");
  };

  return (
    <div>
      {loading && "Loading....."}
      {data.map((mahin, index) => (
        <div key={index}>
          <p>{mahin.userId}</p>
          <h1>{mahin.title}</h1>
          <p>{mahin.body}</p>
        </div>
      ))}
    </div>
  );
}
