import React, { useEffect } from 'react'
import {createBrowserRouter, Navigate, RouterProvider, useNavigate} from 'react-router'
import MainLayout from '../admin/feature/layouts/MainLayout'
import PublicLayout from '../admin/feature/layouts/PublicLayout'
import Login from '../admin/feature/auth/ui/pages/Login'
import { currentLoggedUser, loginUser } from '../admin/feature/auth/state/authActions'
import { useDispatch, useSelector } from 'react-redux'
import { setUser } from '../admin/feature/auth/state/authSlice'


const AppRoutes = () => {
    
    
const dispatch = useDispatch();


const { accessToken } = useSelector((store) => store.auth);

console.log(accessToken)

useEffect(() => {
  const getCurrentUser = async () => {
    try {
      if (!accessToken) return;

      const response = await currentLoggedUser(accessToken);

      dispatch(setUser(response.data));
    } catch (error) {
      console.log("GetMe error:", error);
   
    }
  };

  getCurrentUser();
}, [accessToken, dispatch]);

    const router = createBrowserRouter([
        {
            path:'/dashboard',
            element:<MainLayout   />,
            
        },
        {
            path:'/',
            element:<PublicLayout/>,
            children:[
                {
                    path:'',
                    element:<Login/>
                }
            ]
        }
    ])

  return <RouterProvider router={router} />
}

export default AppRoutes