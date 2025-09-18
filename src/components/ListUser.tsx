import { useSelector } from "react-redux";

export default function ListUser() {
  const result = useSelector((data: any) => {
    return data.listuser;
  });
  return (
    <div>
      <h1>Bài 2</h1>
      <table
        style={{
          borderCollapse: "collapse",
          width: "100%",
          textAlign: "center",
          border: "1px solid gray",
        }}
      >
        <thead>
          <th>ID</th>
          <th>Tên</th>
          <th>Giới tính</th>
          <th>Ngày Sinh</th>
          <th>Địa chỉ</th>
          <th>Chức Năng</th>
        </thead>
        <tbody>
          {result.map((item: any) => {
            return (
              <tr key={item.id}>
                <td>{item.id}</td>
                <td>{item.name}</td>
                <td>{item.gender}</td>
                <td>{item.birth}</td>
                <td>{item.address}</td>
                <td>
                  <button>Sửa</button>
                  <button>Xóa</button>
                </td>
              </tr>
            );
          })}
        </tbody>
      </table>
    </div>
  );
}
