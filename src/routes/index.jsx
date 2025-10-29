import { createBrowserRouter } from "react-router";
import App from "../App.jsx";
import CheckEmailPage from "../Pages/CheckEmailPage.jsx";
import RegisterPage from "../Pages/RegisterPage.jsx";
import CheckPasswordPage from "../Pages/CheckPasswordPAge.jsx";
import Home from "../Pages/Home.jsx";
import MessageContainer from "../Components/MessageContainer.jsx";
import AuthLayout from "../layouts/AuthLayout.jsx";
import LoginPage from "../Pages/LoginPage.jsx";

const router = createBrowserRouter([
  {
    path: "/",
    element: <App />,
    children: [
      {
        index: "/",
        element: <Home />,
        children: [
          {
            path: ":id",
            element: <MessageContainer />,
          },
        ],
      },
      {
        path: "register",
        element: (
          <AuthLayout>
            <RegisterPage />
          </AuthLayout>
        ),
      },
      {
        path: "login",
        element: <LoginPage />,
      },
      {
        path: "checkEmailPage",
        element: <CheckEmailPage />,
      },
      {
        path: "checkPassword",
        element: <CheckPasswordPage />,
      },
    ],
  },
]);

export default router;
