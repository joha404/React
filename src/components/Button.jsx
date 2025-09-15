import toast from "react-hot-toast";
import b from "./style.module.css";

export default function Button() {
  const mahin = () => {
    console.log("Button Clicked");
    toast.success("Button Clicked by Me");
  };
  return (
    <div>
      <button onClick={() => mahin()} className={b.button}>
        Click Me
      </button>
    </div>
  );
}
