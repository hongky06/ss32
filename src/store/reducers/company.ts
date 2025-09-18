
const initialState = "Rikkei Academy";

export default function companyReducer(state = initialState, action:any) {
  switch (action.type) {
    case "changeCompany":
      return state === "RikkeiSoft" ? "Rikkei Academy" :"RikkeiSoft"; 
    default:
      return state;
  }
}
