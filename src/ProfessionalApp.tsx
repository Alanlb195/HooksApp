import { RouterProvider } from "react-router"
import { appRouter } from "./09-useContext/router/app.router"
import { UserContextProvider } from "./09-useContext/context/UserContext"

export const ProfessionalApp = () => {
    return (
        <UserContextProvider>
            <div className='bg-gradient'>
                <RouterProvider router={appRouter} />
            </div>
        </UserContextProvider>
    )
}
