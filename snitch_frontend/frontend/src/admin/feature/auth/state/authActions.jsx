import { useSelector } from "react-redux"
import { axiosInstance } from "../../../../config/axiosInstance"

export const loginUser =async (userData)=>{
    try {
        const response = await axiosInstance.post('/auth/login', userData )
        console.log('user loggin kar rha hai')
        return response.data
        
        
    } catch (error) {
        console.log('error in auth api', error)
        
    }
}

export const currentLoggedUser = async (accessToken) => {
  try {
    console.log("Current logged in user");

    const response = await axiosInstance.get("/auth/getme", {
      headers: {
        Authorization: `Bearer ${accessToken}`,
      },
    });

    console.log(
      "RESPONSE FROM THE CURRENT LOGGED IN USER",
      response.data
    );

    return response.data;
  } catch (error) {
    console.log("Error in auth API", error);
    throw error;
  }
};