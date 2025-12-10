// 用户相关的状态管理
import { createSlice } from "@reduxjs/toolkit";
import { request } from "@/utils";
import { setToken as _setToken, getToken, removeToken } from "@/utils";

const userStore = createSlice({
    name: 'user',
    initialState: {
        token: getToken() || ''
    },
    reducers: {
        setToken(state, action) {
            state.token = action.payload
            // 本地存储一份token，防止刷新页面丢失
            _setToken(action.payload)
        }
    }
})

const { setToken } = userStore.actions
const userReducer = userStore.reducer


const fetchLogin = (loginForm) => {
    return async (dispatch) => {
        const res = await request.post('/authorizations', loginForm)
        dispatch(setToken(res.data.data.refresh_token))
        // console.log(res.data.data.refresh_token);

    }
}

export { setToken, fetchLogin }
export default userReducer