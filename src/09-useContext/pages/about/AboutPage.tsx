import { UserContext } from "@/09-useContext/context/UserContext";
import { Button } from "@/components/ui/button";
import { use } from "react";
import { Link } from "react-router";

export const AboutPage = () => {

    const { isAuthenticated } = use(UserContext);

    // console.log('Hello from about');
    return (
        <div className="flex flex-col items-center justify-center min-h-screen">
            <h1 className="text-2xl font-bold">Pagina sobre mi</h1>
            <hr />

            <div className="flex flex-col gap-2">
                {/* perfil de usuario si tiene sesion */}
                {
                    isAuthenticated && (
                        <Link
                            className="underline hover:text-blue-500 text-2xl"
                            to="/profile">
                            Perfil
                        </Link>
                    )
                }

                {/* login / logout */}
                {
                    isAuthenticated ? (
                        <Button variant='destructive' className="mt-4">
                            Salir
                        </Button>
                    ) : (
                        <Link className="underline hover:text-blue-500 text-2xl" to="/login">Iniciar sesion</Link>
                    )
                }
            </div>
        </div>
    )
}
