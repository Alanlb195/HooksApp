import { UserContext } from "@/09-useContext/context/UserContext"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { use, useState } from "react"
import { Link, useNavigate } from "react-router"
import { toast } from "sonner"

export const LoginPage = () => {

    const { login } = use(UserContext);
    const [userId, setUserId] = useState('');

    const navigation = useNavigate();

    const handleSubmit = (event: React.FormEvent<HTMLFormElement>) => {
        event.preventDefault();
        // console.log({ userId });

        const result = login(+userId);
        // console.log({ result });

        if (!result) {
            toast('Usuario no encontrado', {
                duration: 2_000,
                actionButtonStyle: {
                    backgroundColor: 'black',
                    color: 'white',
                }
            })
            // return;
        }
        navigation('/profile');
    }

    return (
        <div className="flex flex-col items-center min-h-screen">
            <h1 className="text-4xl font-bold">Login</h1>
            <hr />

            <form onSubmit={(e) => handleSubmit(e)} className="flex flex-col gap-2 my-10">

                <Input
                    type="number"
                    placeholder="User ID"
                    onChange={(e) => setUserId(e.target.value)}
                />

                <Button
                    type="submit"
                    variant="secondary"
                >
                    Login
                </Button>

            </form>

            <Link to="/about">
                <Button variant="ghost">Go to about page</Button>
            </Link>
        </div>
    )
}
