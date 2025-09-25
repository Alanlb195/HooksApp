
//* #1 Usando FC (FunctionComponent) + PropsWithChildren

// import { useState, type FC, type PropsWithChildren } from "react";

// export const UserContextProvider: FC<PropsWithChildren> = ({ children }) => {
//     const [name, setName] = useState("Alan");

//     return (
//         <>{children}</>
//     );
// };

//* Notas:
// PropsWithChildren añade automáticamente la prop children de tipo ReactNode.
// No hace falta volver a tipar { children }: PropsWithChildren en el argumento, porque el FC ya lo infiere.




//* #2 Usando interface + React.ReactNode
// import { useState } from "react";

// interface Props {
//     children: React.ReactNode;
// }

// export function UserContextProvider({ children }: Props) {
//     const [name, setName] = useState("Alan");

//     return <>{children}</>;
// }

// * Notas:
// children se declara explícitamente.
// No usamos FC, solo una función normal.
// Es la forma preferida por mucha gente que quiere evitar las particularidades de FC (por ejemplo, el tipo implícito de children o el tipo para defaultProps).


//* #3 Props tipados en línea (inline) con PropsWithChildren
// import { useState, type PropsWithChildren } from "react";

// export const UserContextProvider = ({ children }: PropsWithChildren) => {
//     const [name, setName] = useState("Alan");

//     return <>{children}</>;
// };

//* Notas:
// Usamos PropsWithChildren directamente en la firma del argumento.
// No necesitamos crear interfaz ni usar FC.




//* forma que usare... #3
import { createContext, useEffect, useState, type PropsWithChildren } from "react";
import { users, type User } from "../data/user-mock-data";

type AuthStatus = 'checking' | 'authenticated' | 'not-authenticated';

interface UserContextProps {
    // state
    authStatus: AuthStatus;
    user: User | null;
    isAuthenticated: boolean;

    // methods
    login: (userId: number) => boolean;
    logout: () => void;
}

export const UserContext = createContext({} as UserContextProps);

export const UserContextProvider = ({ children }: PropsWithChildren) => {

    const [authStatus, setAuthStatus] = useState<AuthStatus>('checking');
    const [user, setUser] = useState<User | null>(null);

    const handleLogin = (userId: number) => {
        const user = users.find((user) => user.id === userId);

        if (!user) {
            setUser(null);
            setAuthStatus('not-authenticated');
            return false;
        }

        setUser(user);
        setAuthStatus('authenticated');
        localStorage.setItem('userId', user.id.toString());
        return true;
    }

    const handleLogout = () => {
        setAuthStatus('not-authenticated');
        localStorage.removeItem('userId');
        setUser(null);
    }


    useEffect(() => {
        const storedUserId = localStorage.getItem('userId');
        if (storedUserId) {
            handleLogin(+storedUserId);
        }

        handleLogout();
    }, [])


    return (
        <UserContext.Provider value={{
            authStatus: authStatus,
            user: user,
            isAuthenticated: authStatus === 'authenticated',
            login: handleLogin,
            logout: handleLogout,

        }}>
            {children}
        </UserContext.Provider>
    )
};