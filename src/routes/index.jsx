import {createBrowserRouter} from "react-router-dom";
import Layout from "../components/Layout.jsx";
import Home from "../pages/home.jsx";
import Tasks from "../pages/Task/tasks.jsx";

const router = createBrowserRouter([
    {
        path: '/',
        element: <Layout/>,
        children: [
            {index: true, element: <Home/>},
            {path: '/tasks', element: <Tasks/>}
        ]
    }
])

export default router