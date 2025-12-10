import { Layout, Menu, Popconfirm } from 'antd'
import {
    HomeOutlined,
    DiffOutlined,
    EditOutlined,
    LogoutOutlined
} from '@ant-design/icons'
import './index.scss'
import { Outlet, useLocation } from 'react-router-dom'
import { useNavigate } from 'react-router-dom'
import { fetchUserInfo, clearUserInfo } from '@/store/modules/user'
import { useEffect } from 'react'
import { useDispatch, useSelector } from 'react-redux'


const { Header, Sider } = Layout

const items = [
    {
        label: '首页',
        key: '/home',
        icon: <HomeOutlined />
    },
    {
        label: '文章管理',
        key: '/article',
        icon: <HomeOutlined />
    },
    {
        label: '创建文章',
        key: '/publish',
        icon: <HomeOutlined />
    }
]

const GeekLayout = () => {
    const dispatch = useDispatch()
    const navigate = useNavigate()
    const onMenuClick = (e) => {
        navigate(e.key)
    }
    // 1.被选菜单高亮
    // 获取当前路径
    const location = useLocation()
    // console.log(location.pathname);
    // ant-menu-item-selected
    const SelectedKey = location.pathname

    // 2.显示用户信息
    useEffect(() => {
        dispatch(fetchUserInfo())
    }, [dispatch])
    // 获取fetch到的用户信息
    const name = useSelector(state => state.user.userInfo.name)

    // 退出登录确认的回调函数
    const onConfirm = () => {
        // console.log('确认')
        dispatch(clearUserInfo())
        navigate('/login')
    }
    return (
        <Layout>
            <Header className="header">
                <div className="logo" />
                <div className="user-info">
                    <span className="user-name">{name}</span>
                    <span className="user-logout">
                        <Popconfirm title="是否确认退出？" okText="退出" cancelText="取消" onConfirm={onConfirm}>
                            <LogoutOutlined /> 退出
                        </Popconfirm>
                    </span>
                </div>
            </Header>
            <Layout>
                <Sider width={200} className="site-layout-background">
                    <Menu
                        mode="inline"
                        theme="dark"
                        selectedKeys={SelectedKey}
                        style={{ height: '100%', borderRight: 0 }}
                        items={items}
                        onClick={onMenuClick}
                    >
                    </Menu>
                </Sider>
                <Layout className="layout-content" style={{ padding: 20 }}>
                    {/* 二级路由出口 */}
                    <Outlet />
                </Layout>
            </Layout>
        </Layout>
    )
}

export default GeekLayout