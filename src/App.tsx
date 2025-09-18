import { BrowserRouter, Route, Routes } from "react-router-dom";
import ChangeState from "./components/ChangeState";
import Counter from "./components/Counter";
import ListUser from "./components/ListUser";
import Profile from "./components/Profile";
import RandomNumber from "./components/RandomNumber";
import Student from "./components/Student";
import ThemeApp from "./components/ThemeApp";
import Register from "./components/Register";
import Login from "./components/Login";
import { useSelector } from "react-redux";
import { useEffect } from "react";

export default function App() {
  const user = useSelector((state: any) => state.auth.user);
  useEffect(() => {
    console.log("Thông tin user đang đăng nhập:", user);
  }, [user]);
  return (
    <div>
      {/* <Student /> */}
      {/* <Profile />
      <ListUser />
      <Counter />
      <RandomNumber />
      <ChangeState />
      <ThemeApp /> */}
      <BrowserRouter>
        <Routes>
          <Route path="/" element={<Register />} />
          <Route path="/login" element={<Login />} />
        </Routes>
      </BrowserRouter>
      {user ? <p>Xin chào {user.email}</p> : <p>Bạn chưa đăng nhập</p>}
    </div>
  );
}
