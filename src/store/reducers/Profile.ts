// Reducers bản chất là những cái hàm, mục đích của hàm để tính toán trả về state mới dựa vào action
const initialState ={
    id:1,
    name:"Đỗ Khắc Quyền",
    gender:"Nam",
    BirthDay:"09/04//2006",
    address:"Hà Đông, Hà Nội"
}
export const ReducersProfile:any=(state = initialState, action:any)=>{
    switch(action.type){
        case"get":
            return{...state}
        default:
            return state
    }
}