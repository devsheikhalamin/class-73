import { useLogoutQuery } from "@/redux/modules/authApi/auth.api";
import { useNavigate } from "react-router";

function LogOutPage() {

    const { data } = useLogoutQuery(undefined);
    const navigate = useNavigate();

    if (data) {
        navigate('/login');
    }
    return (
        <>
            <div className="container mx-auto flex h-screen w-screen flex-col items-center justify-center">
                <h1 className="mb-4 text-2xl font-bold">You have been logged out</h1>
                <p className="mb-8 text-center">Thank you for using our application. You have successfully logged out.</p>
            </div>
        </>
    );
}

export default LogOutPage;