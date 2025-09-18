// Reducers bản chất là những cái hàm, mục đích của hàm để tính toán trả về state mới dựa vào action
const initialState = {
    users:[
        {
            id:1,
            name:"Minh thu"
        },
        {
            id:2,
            name:"Minh Huyền"
        },
        {
            id:3,
            name:"Lan Hồng"
        },

    ]
 
};
export const ReducersStudent: any = (state = initialState, action: any) => {
  switch (action.type) {
    case "ADD":
      return { ...state };
    case "EDIT":
        return {...state}
    case "DELETE":
        return{...state}
    default:
      return state;
  }
};
