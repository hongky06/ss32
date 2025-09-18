import { useDispatch, useSelector } from "react-redux";

export default function RandomNumber() {
  // Lấy state random từ store
  const result = useSelector((state: any) => state.random);
  const dispatch = useDispatch();

  const random = () => {
    dispatch({ type: "random" });
  };

  return (
    <div>
      <h1>Bài 4</h1>
      <p>
        <span>[</span>
        {Array.isArray(result) &&
          result.map((element: number, index: number) => (
            <span key={index}>
              {element}
              {index !== result.length - 1 ? ", " : ""}
            </span>
          ))}
        <span>]</span>
      </p>
      <button onClick={random}>Random</button>
    </div>
  );
}
