
import { useDispatch, useSelector } from "react-redux";

export default function ChangeState() {

  const company = useSelector((state: any) => state.company);
  const dispatch = useDispatch();

  const handleChange = () => {
    dispatch({ type: "changeCompany" });
  };

  return (
    <div style={{ padding: "20px" }}>
      <h1>Company: {company}</h1>
      <button onClick={handleChange}>Change state</button>
    </div>
  );
}
