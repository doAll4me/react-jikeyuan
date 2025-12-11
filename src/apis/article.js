// 文章相关的接口函数 请求
import { request } from "@/utils";

// 1.请求所有频道
export function getChannelAPI() {
    return request({
        url: '/channels',
        method: 'GET'
    })
}

