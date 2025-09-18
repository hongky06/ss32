const listUser=[
    {
    id:1,
    name:"Nguyễn Văn A",
    gender:"Nam",
    birth:"01/01/1999",
    address:"Hà Nội"
},
    {
    id:2,
    name:"Nguyễn Văn B",
    gender:"Nữ",
    birth:"02/09/1999",
    address:"TP HCM"
},
]
export const ReducersUser:any = (state= listUser, action:any)=>{
    switch(action.type){
        case "ADD":
            return state
        default:
            return state
    }
}