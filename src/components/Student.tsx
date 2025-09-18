import { useSelector } from "react-redux";

export default function Student() {
  const result = useSelector((data: any) => {

    return data.students.users;
  });

  return (
    <div>
      <h1>Quản lý sinh viên</h1>
      <ul>
        {result.map((item: any) => {
          return <li key={item.id}>{item.name}</li>;
        })}
      </ul>
    </div>
  );
}
