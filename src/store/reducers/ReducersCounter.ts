// Reducers bản chất là những cái hàm, mục đích của hàm để tính toán trả về state mới dựa vào action
const initialState ={
    count:0,
    status:true
}
export const ReducersCounter:any=(state = initialState, action:any)=>{
    switch(action.type){
        case"INCREMENT":
            state.count = state.count +1;
       
            return {...state}
        case "giam":
            state.count = state.count -1
            return {...state}
        default:
            return state
    }
}