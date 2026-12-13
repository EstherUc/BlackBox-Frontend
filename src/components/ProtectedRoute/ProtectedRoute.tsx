import { Navigate, Outlet, useLocation } from "react-router";
import { useUser } from "../../context/UserContext";
import Loading from "../Loading/Loading";


function ProtectedRoute() {

    const { user, isLoading } = useUser();
    const location = useLocation();

    //Esperamos a comprobar si existe una sesión (esperamos a la API que confirme si existe una cookie válida)
    if (isLoading) {
        return <Loading message="Comprobando credenciales..." />;
    }

    //Si no hay sesión, redirigimos al login
    if (!user) {
        return (
            //en state guardamos la ruta de procedencia */
            <Navigate to="/login" state={{ from: location.pathname }} replace /> 
        );
    }

    return <Outlet />;
}

export default ProtectedRoute;