// import Login from "./components/Login";
import {
  createBrowserRouter,
  Navigate,
  RouterProvider,
} from "react-router-dom";
import Register from "./components/Register";
import NotFound from "./components/NotFound";
import Login from "./components/Login";
import { Provider, useDispatch, useSelector } from "react-redux";
// import { store } from "./store/store";
import { useEffect, useState } from "react";
import { fetchRefreshTokens, logout } from "./feature/authSlice";
import Plans from "./pages/Plans";
import Dashboard from "./pages/Dashboard";

function App() {
  // const dispatch = useDispatch();
  // const { token } = useSelector((state) => state.auth);
  // const [isLoading, setIsLoading] = useState(true);

  const router = createBrowserRouter([
    {
      path: "/",
      // element: token ? <Dashboard /> : <Navigate to="/login" />,
      element: <Dashboard />,
      // element: <Plans />,
      children: [{ index: true, element: <Plans /> }],
    },
    { path: "/login", element: <Login /> },
    { path: "/register", element: <Register /> },
    { path: "*", element: <NotFound /> },
  ]);

  // useEffect(() => {
  //   const checkAuth = async () => {
  //     try {
  //       await dispatch(fetchRefreshTokens()).unwrap();
  //     } catch (error) {
  //       dispatch(logout());
  //     }
  //     setIsLoading(false);
  //   };
  //   checkAuth();
  // }, [dispatch]);

  // if (isLoading) {
  //   return <div>Loading...</div>;
  // }

  return (
    // <Provider store={store}>
    <RouterProvider router={router} />
  );
}

export default App;
