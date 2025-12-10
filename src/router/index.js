import { createBrowserRouter } from 'react-router-dom'
import Layout from '@/pages/layout'
import Login from '@/pages/login'
import { AuthRoute } from '@/components/AuthRoute'
import Article from '@/pages/article'
import Publish from '@/pages/publish'
import Home from '@/pages/home'

const router = createBrowserRouter([
    {
        path: '/',
        element: <AuthRoute ><Layout /></AuthRoute>,
        children: [
            {
                path: 'home',
                element: <Home />
            },
            {
                path: 'article',
                element: <Article />
            },
            {
                path: 'publish',
                element: <Publish />
            }
        ]
    },
    {
        path: '/login',
        element: <Login />
    }
])

export default router