import React, { useEffect, useState } from 'react'
import { createContext } from 'react'
import { backendUrl } from '../Util/AppConstants'
import axios from 'axios'
import { toast } from 'react-toastify';


export const providerContext = createContext()
export const AppContext = (props) => {
  axios.defaults.withCredentials=true;
  const url = backendUrl.BackEndURL
  const [isLoggedIn, setLoggedIn] = useState(false)
  const [userData, setUserData] = useState()

  const getUserData = async () => {
    try {
      const response = await axios.get(`${url}/profile`)
      if (response.status === 200) {
        setUserData(response.data);
        return response.data
      }
      else {
        toast.error("Unable to retrive profile");
      }
    } catch (err) {
      toast.error(err.message);
    }
  }

  const isAccVerified=async()=>{
    try{
      const response=await axios.get(`${url}/is-Authenticated`);
      if(response.status===200 && response.data===true){
        setLoggedIn(true);
        await getUserData()
      }
      else{
        setLoggedIn(false)
      }
    }catch(err){
      console.log(err)
    }
  }
  useEffect(()=>{isAccVerified()},[])

   const contextValue = {
      url,
      isLoggedIn, setLoggedIn,
      userData, setUserData,
      getUserData,isAccVerified
    }



  return (
    <providerContext.Provider value={contextValue}>
      {props.children}
    </providerContext.Provider>
  )
}
