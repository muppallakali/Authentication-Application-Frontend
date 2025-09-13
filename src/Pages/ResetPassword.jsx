import React, { useContext, useRef, useState } from 'react'
import { assets } from '../assets/asset'
import { Link, useNavigate } from 'react-router'
import { providerContext } from '../Context/AppContext';
import axios from 'axios';
import { toast } from 'react-toastify';

export default function ResetNewPassword() {
  const [email, setEmail] = useState("");
  const [newPassword, setNewPassword] = useState("")
  const [otp,setOtp]=useState("")
  const [isOtpSubmited, setISOtpSubmited] = useState(false)
  const [loading, setLoading] = useState(false)
  const inputRefs = useRef([]);
  const { url, getUserData } = useContext(providerContext)
  const navigate = useNavigate()
  const [otpSent, setOtpSent] = useState(false)
  const [isMailVerified,setIsMailVerified]=useState(true)
  const handleEmail = async (e) => {
    e.preventDefault();
    try {
      setLoading(true)
      const response = await axios.post(`${url}/send-reset-otp?email=${email}`)
      if (response.status === 200) {
        toast.success("Reset OTP sent to the registered email.")
        setOtpSent(true)
        setIsMailVerified(false)
      }
    }
    catch (err) {
      toast.error(err.response.data.message);
    }
    finally{
      setLoading(false)
    }
  }

  const handleChange = (e, index) => {
    const value = e.target.value.replace(/\D/, "");
    e.target.value = value;
    if (value && index < 5) {
      inputRefs.current[index + 1].focus();
    }
  }

  const handleKeyDown = (e, i) => {
    if (e.key === "Backspace" && !e.target.value && i > 0) {
      inputRefs.current[i - 1].focus();
    }
  }

  const handlePaste = (e) => {
    e.preventDefault();
    const paste = e.clipboardData.getData("text").slice(0, 6).split('');
    paste.forEach((digit, i) => {
      if (inputRefs.current[i]) {
        inputRefs.current[i].value = digit;
      }
    })
    const next = paste.length < 6 ? paste.length : 5;
    inputRefs.current[next].focus();
  };

  const verifyOtp = async () => {
    const otp = inputRefs.current.map(input => input.value).join("")
    if (otp.length != 6) {
      toast.error("Enter 6 Digit OTP.")
      return;
    }
    setOtp(otp)
    setISOtpSubmited(true)
    setOtpSent(false)
  }

  const handleResetNewPassword=async()=>{
    try {
      setLoading(true)
      const response = await axios.post(`${url}/reset-password`, { newPassword, otp, email })
      if (response.status === 200) {
        toast.success("Password reset Success")
        navigate("/login")
      } else {
        toast.error("OTP didnt match");
      }
    } catch (err) {
     toast.error(err.response.data.message);
    }
    finally {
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
      {isMailVerified && 
      <div className="card" style={{ maxWidth: "400px", width: "100%" }}>
        <div className="card-body">
          <h1 className="text-center fw-bold mt-4">Reset Password</h1>
          <p className=" text-center mt-3">Enter your registered email address</p>
          <form onSubmit={handleEmail}>
            <input type="email" className="form-control my-3 rounded-pill" placeholder='Enter email addresss' onChange={(e) => setEmail(e.target.value)} required />
            <button className="btn btn-primary w-100 my-3" type='submit'disabled={loading}>{loading?"Submiting...":"Submit"}</button>
          </form>
        </div>
      </div>
      }
      {otpSent &&
        <div className="card">
          <div className="card-body">
            <h2 className="text-center fw-bold mt-4">Password Reset OTP</h2>
            <p className="text-muted">Enter the 6-digit code sent to your email</p>
            <div className="mt-4 mb-4 d-flex gap-2 justify-content-center">
              {[...Array(6)].map((_, i) => (
                <input key={i} type='text' maxLength={1} className='form-control text-center otp-input' style={{ width: '45px', height: '45px', fontSize: '20px', textAlign: 'center', borderRadius: '8px' }}
                  ref={(e) => (inputRefs.current[i] = e)}
                  onChange={(e) => handleChange(e, i)}
                  onKeyDown={(e) => handleKeyDown(e, i)}
                  onPaste={handlePaste} />
              ))}
            </div>
          </div>
          <button className="btn btn-primary w-100 mb-4" disabled={loading} onClick={verifyOtp}>{loading ? "Verifying..." : 'Verify OTP'}</button>
        </div>
      }
      {
        isOtpSubmited && email &&
        (<div className="card">
          <div className="card-body">
            <h1 className="m-3">New Password</h1>
            <p className="m-2 text-center text-muted">Enter Your New Password</p>
            <input type="password" className='form-control my-4 rounded-pill' onChange={(e) =>setNewPassword(e.target.value)} placeholder='***********' value={newPassword}required />
            <button className='btn btn-primary w-100 mb-3'onClick={handleResetNewPassword} disabled={loading}>{loading?"Reseting Password...":"Reset Password"}</button>
          </div>
        </div>)
      }
    </div>
  )
}
