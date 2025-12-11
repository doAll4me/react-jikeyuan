// 用户相关的状态管理
import { createSlice } from "@reduxjs/toolkit";
import { request } from "@/utils";
import { setToken as _setToken, getToken, removeToken } from "@/utils";
import { loginAPI, getProfileAPI } from "@/apis/user";

const userStore = createSlice({
    name: 'user',
    initialState: {
        token: getToken() || '',
        userInfo: {}
    },
    reducers: {
        setToken(state, action) {
            state.token = action.payload
            // 本地存储一份token，防止刷新页面丢失
            _setToken(action.payload)
        },
        setUserInfo(state, action) {
            state.userInfo = action.payload
        },
        clearUserInfo(state) {
            state.userInfo = {}
            state.token = ''
            removeToken()
        }
    }
})

const { setToken, setUserInfo, clearUserInfo } = userStore.actions
const userReducer = userStore.reducer

// 异步方法封装 获取用户token
const fetchLogin = (loginForm) => {
    return async (dispatch) => {
        const res = await loginAPI(loginForm)
        dispatch(setToken(res.data.data.token))
        // console.log(res.data.data.refresh_token);

    }
}

// 异步方法封装 获取用户信息
const fetchUserInfo = () => {
    return async (dispatch) => {
        const res = await getProfileAPI()
        // console.log(res.data.data);
        dispatch(setUserInfo(res.data.data))
    }
}

export { setToken, fetchLogin, fetchUserInfo, clearUserInfo }
export default userReducer