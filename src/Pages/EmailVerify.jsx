import React, { useContext, useState } from 'react'
import { assets } from '../assets/asset'
import { Link, useNavigate } from 'react-router'
import { useRef, useEffect } from 'react';
import { providerContext } from '../Context/AppContext';
import axios from 'axios';
import { toast } from 'react-toastify';

export default function EmailVerify() {
  const inputRefs = useRef([]);
  const [loading, setLoading] = useState(false)
  const { getUserData, isLoggedIn, userData, url } = useContext(providerContext)
  const navigate = useNavigate();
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
    try {
      setLoading(true)
      const response = await axios.post(`${url}/verifyEmail`, { otp })
      if (response.status === 200) {
        toast.success("Verification Success")
        getUserData();
        navigate("/")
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
 
useEffect(()=>{
  isLoggedIn && userData && userData.isAccountVerified && navigate("/")
},[isLoggedIn,userData])



  return (

    <>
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
        <div className="card mb-8 d-flex justify-content-center align-items-center bg-white" style={{ maxWidth: '400px', width: '100%' }}>
          <h2 className="text-center fw-bold mt-4">Email Verification OTP</h2>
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
          <button className="btn btn-primary w-100 mb-4" disabled={loading} onClick={verifyOtp}>{loading ? "Verifying..." : 'Verify Email'}</button>
        </div>
      </div>


    </>


  )
}
