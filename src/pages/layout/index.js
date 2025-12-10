// 测试token是否注入到请求拦截器里
import { request } from "@/utils"
import { useEffect } from "react"

const Layout = () => {
    useEffect(() => {
        request.get('/user/profile')
    }, [])
    return <div>Layout</div>
}

export default Layout