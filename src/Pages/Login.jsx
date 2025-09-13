import React, { useContext, useState } from 'react'
import { Link, useNavigate } from 'react-router'
import { assets } from '../assets/asset'
import { providerContext } from '../Context/AppContext';
import axios from 'axios';
import { toast } from 'react-toastify';

export default function Login() {
  const [isAccCreated, setIsAccCreated] = useState(true);
  const[loading,setLoading]=useState(false)
  const[email,setEmail]=useState("")
  const[password,setPassword]=useState("")
  const[name,setName]=useState("")
  const {url,setLoggedIn,getUserData}=useContext(providerContext);
  const navigate=useNavigate();

  const onSubmithandler=async(e)=>{
    e.preventDefault()
    axios.defaults.withCredentials=true;
    setLoading(true)
    try{
      if(isAccCreated){
       const response=await axios.post(`${url}/register`,{name,email,password})
       if(response.status===201){
        toast.success("Account created successfully.");
        navigate('/')    
        setEmail("")
        setName("")
        setPassword("")    
       }
       else{
        toast.error("Email already exists");
       }
      }
      else{
        const response=await axios.post(`${url}/login`,{email,password})
        if(response.status===200){
          setLoggedIn(true);  
          getUserData();
          navigate('/')
        }
        else{
          toast.error("Bad credentials");
        }
      }
    }
    catch(err){
      toast.error(err.response.data.message);
    console.log(err)
  }
  finally{
    setLoading(false);
  }
  }
  return (
    <div className=" position-relative min-vh-100 d-flex align-items-center justify-content-center"
      style={{ background: 'linear-gradient(90deg,#6a5af9,#8268f9)', border: "none" }}>
      <div style={{ position: "absolute", top: "20px", left: "30px", display: "flex", alignItems: "center" }}>
        <Link to='/' style={{
          display: 'flex',
          alignItems: "center",
          gap: 5,
          fontWeight: "bold",
          fontSize: "24px",
          textDecoration: "none"
        }}>
          <img src={assets.logo} alt="logo" height={32} width={32} />
          <span className='fw-bold fs-4 text-light'>Authify</span>
        </Link>
      </div>
      <div className="card p-4" style={{ maxWidth: '400px', width: '100%' }}>
        <h2 className="text-center mb-4">{isAccCreated ? "Create Account" : "Login"}</h2>
        <form onSubmit={onSubmithandler}>
          {isAccCreated && <div className="mb-3">
            <label className="form-label" htmlFor='name'>Name</label>
            <input onChange={(e)=>setName(e.target.value)} type='text' id='name' required className="form-control" placeholder="Enter Name" />
          </div>}
          <div className="mb-3">
            <label className="form-label" htmlFor='email'>Email Id</label>
            <input onChange={(e)=>setEmail(e.target.value)} type='text' id='email' required className="form-control" placeholder="Enter Email" />
          </div>
          <div className="mb-3">
            <label htmlFor='password' className="form-label">Password</label>
            <input onChange={(e)=>setPassword(e.target.value)} type='password' id='password' required className="form-control" placeholder="**********" />
          </div>
          <div className="mb-3 d-flex justify-content-center ">
            <Link className='text-decoration-none' to={'/reset-password'}disabled={isAccCreated}>{isAccCreated?"":"Forgot Password?"}</Link>
          </div>
          <button className="btn btn-primary w-100" type='submit' disabled={loading} >{loading?"Loading...":isAccCreated ? "Signup" : "Login"}</button>
          <div className='text-center mt-3'>
            {isAccCreated ? (
              <>Already have an account?{" "}
                <span onClick={()=>setIsAccCreated(false)} className='text-decoration-underline'style={{ cursor: 'pointer' }}>Login here</span></>
            ) : (<>
              Don't have an account?
              <span className="text-decoration-underline" onClick={()=>setIsAccCreated(true)} style={{ cursor: 'pointer' }}>Create an Account</span></>)}
          </div>
        </form>
      </div>
    </div>
  )
}
