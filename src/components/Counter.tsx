// import React from 'react'

import { useDispatch, useSelector } from "react-redux";

export default function Counter() {
  const result: any = useSelector((data: any) => {
    return data.counter;
  });
  const dispatch = useDispatch();
  const increate = () => {
    dispatch({ type: "INCREMENT" });
  };
  const giam = () => {
    dispatch({ type: "giam" });
  };
  return (
    <div>
      <h1>Ứng dụng Counter</h1>
      <p>Giá trị counter: {result.count}</p>
      <button onClick={increate}>Tăng</button>
      <button onClick={giam}>Giảm</button>
    </div>
  );
}
