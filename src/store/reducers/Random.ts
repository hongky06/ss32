const Arry:number[]=[]

export const ReducersRandom :any= (state=Arry, action:any)=>{
    switch(action.type){
        case"random":

            let a = Math.ceil(Math.random()*100)
            state.push(a)
            console.log(state);
            return [...state]
        default:
            return state
    }
}