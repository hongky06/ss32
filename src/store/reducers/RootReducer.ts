import { combineReducers } from "redux";
import { ReducersCounter } from "./ReducersCounter";
import { ReducersStudent } from "./Student";
import { ReducersProfile } from "./Profile";
import { ReducersUser } from "./User";
import { ReducersRandom } from "./Random";
import companyReducer from "./company";
import themeReducer from "./themeReducer";
import authReducer from "./authReducer";


export const RootReducer = combineReducers({
    counter:ReducersCounter,
    students:ReducersStudent,
    profile:ReducersProfile,
    listuser:ReducersUser,
    random:ReducersRandom,
    company: companyReducer,
    theme: themeReducer,
     auth: authReducer,
})