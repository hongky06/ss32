
const initialState = {
  mode: "light", 
};

export default function themeReducer(state = initialState, action:any) {
  switch (action.type) {
    case "toggleTheme":
      return {
        ...state,
        mode: state.mode === "light" ? "dark" : "light",
      };
    default:
      return state;
  }
}
