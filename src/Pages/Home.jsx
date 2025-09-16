import { useEffect, useState } from "react";
import { getAllPosts } from "../api/home/home";
import Hero from "../components/home/Hero";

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
      <Hero />
    </div>
  );
}
