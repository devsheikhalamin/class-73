
import DashboardLayout from "@/components/Layout/DashboardLayout";
import FontLayout from "@/components/Layout/FontLayout";
import LoginPage from "@/pages/auth/login";
import LogOutPage from "@/pages/auth/logout";
import ResetPassword from "@/pages/auth/ResetPassword";
import SendOtp from "@/pages/auth/SendOtp";
import SignUpPage from "@/pages/auth/SignUp";
import ContactPage from "@/pages/Contact/Contact";
import HomePage from "@/pages/home";
import MainPage from "@/pages/home/Main";
import IndexBlog from "@/pages/single-blog/indexBlog";
import { WithAuth } from "@/utils/withAuth";
import { createBrowserRouter } from "react-router";


const router = createBrowserRouter([
    {
        path: "/",
        Component: FontLayout,
        children: [
            {
                path: "/",
                Component: HomePage,
            },
            {
                path: "/blog",
                Component: MainPage,
            },
            {
                path: "/single-blog/:slug",
                Component: IndexBlog,
            },
            {
                path: "/contact",
                Component: ContactPage
            },
            {
                path: "/login",
                Component: LoginPage,
            },
            {
                path: "/logout",
                Component: LogOutPage,
            },
            {
                path: "/sign-up",
                Component: SignUpPage,
            },
            {
                path: "/send-otp",
                Component: SendOtp,
            },
            {
                path: "/reset",
                Component: ResetPassword,
            }
        ],
    },
    {
        path: "me",
        Component: WithAuth(DashboardLayout)
    }
])

export default router;