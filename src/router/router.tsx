import { createBrowserRouter } from "react-router";

import Root from "../layouts/Root/Root";
import Home from "../pages/Home/Home";
import Cases from "../pages/Cases/Cases";
import Ranking from "../pages/Ranking/Ranking";
import Login from "../pages/Login/Login";
import Register from "../pages/Register/Register";
import NotFound from "../pages/NotFound/NotFound";



const router = createBrowserRouter([
    {
        path: "/",
        element: <Root />,
        children: [
            {
                index: true,
                element: <Home />
            },
            {
                path: "cases",
                element: <Cases />
            },
            {
                path: "ranking",
                element: <Ranking />
            },
            {
                path: "login",
                element: <Login />
            },
            {
                path: "register",
                element: <Register />
            },
            {
                path: "*",
                element: <NotFound />
            }
        ]
    }
]);

export default router;