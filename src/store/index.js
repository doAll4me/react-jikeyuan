// 组合redux子模块 导出总的store实例
import userReducer from "./modules/user";
import { configureStore } from "@reduxjs/toolkit";

export default configureStore({
    reducer: {
        user: userReducer
    }
})
