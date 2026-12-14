import { createBrowserRouter } from "react-router";

import Root from "../layouts/Root/Root";
import Home from "../pages/Home/Home";
import Cases, { casesLoader } from "../pages/Cases/Cases";
import Ranking from "../pages/Ranking/Ranking";
import Login from "../pages/Login/Login";
import Register from "../pages/Register/Register";
import CaseDetail, { caseDetailLoader } from "../pages/CaseDetail/CaseDetail";
import ErrorPage from "../pages/ErrorPage/ErrorPage";
import Loading from "../components/Loading/Loading";
import Game from "../pages/Game/Game";
import ProtectedRoute from "../components/ProtectedRoute/ProtectedRoute";



const router = createBrowserRouter([
    {
        path: "/",
        element: <Root />,
        errorElement: <ErrorPage />,
        hydrateFallbackElement: <Loading />,  //permite mostrar el componente Loading también cuando el usuario entra directamente en una dirección o recarga la página mientras se están recuperando los datos iniciales

        children: [
            {
                errorElement: <ErrorPage />,

                children: [
                    {
                        index: true,
                        element: <Home />
                    },
                    {
                        path: "cases",
                        element: <Cases />,
                        loader: casesLoader
                    },
                    {
                        path: "cases/:id",
                        element: <CaseDetail />,
                        loader: caseDetailLoader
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
                        element: <ProtectedRoute />,
                        children: [
                            {
                                path: "game/:sessionId",
                                element: <Game />
                            }
                        ]
                    },
                    {
                        path: "*",
                        loader: () => {
                            throw new Response(
                                "El recurso solicitado no existe en el sistema BLACKBOX.",
                                { status: 404 }
                            );
                        }
                    },
            
                ]
            }
        ]
    }


]);



export default router;