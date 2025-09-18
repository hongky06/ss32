const initialState = {
  account: null, 
  user: null, 
};

export default function authReducer(state = initialState, action:any) {
  switch (action.type) {
    case "register":
      return {
        ...state,
        account: {
          email: action.payload.email,
          password: action.payload.password,
        },
      };
    case "loginSuccess":
      return {
        ...state,
        user: { email: action.payload.email },
      };
    default:
      return state;
  }
}
