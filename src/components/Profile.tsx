import { useSelector } from "react-redux";

export default function Profile() {
  const result = useSelector((data: any) => {
    console.log(data);
    return data.profile;
  });
  return (
    <div>
      <h1>Thông tin cá nhân</h1>
      <p>ID: {result.id}</p>
      <p>Họ và tên: {result.name}</p>
      <p>Giới tính: {result.gender}</p>
      <p>Ngày sing: {result.BirthDay}</p>
      <p>Địa chỉ: {result.address}</p>
    </div>
  );
}
