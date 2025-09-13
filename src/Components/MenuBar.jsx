import React, { useContext, useEffect, useRef, useState } from 'react'
import { assets } from '../assets/asset'
import { useNavigate } from 'react-router'
import { providerContext } from '../Context/AppContext';
import axios from 'axios';
import { toast } from 'react-toastify';



export default function MenuBar() {
  const [dropdown, setDropdownOpen] = useState(false);
  const dropdownRef = useRef(null);
  const { userData, url,setUserData,setLoggedIn } = useContext(providerContext)
  const navigate = useNavigate()
  useEffect(() => {
    const handleClickOutside = (event) => {
      if (dropdownRef.current && !dropdownRef.current.contains(event.target)) {
        setDropdownOpen(false)
      }
    }
    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);

  }, [])

  const handleLogout = async () => {
    try {
      axios.defaults.withCredentials = true;
      const response = await axios.post(`${url}/logout`)
      if(response.status===200){
        setLoggedIn(false)
        setUserData(false)
        toast.success("Log out successFull 👍 ")
        navigate("/")
      }else{
        toast.error("Issue in Logout")
      }

    }catch(err){
      toast.error(err.response.data.message);
    }
  }
   const sendVerifyOtp = async () => {
    try {
      axios.defaults.withCredentials = true;
      const response = await axios.post(`${url}/sendOtp`);
      if (response.status === 200) {
        navigate("/verify-email");
        toast.success('OTP Sent successfull.')
      }
      else {
        toast.error("Unable to send OTP");
      }
    } catch (err) {
      toast.error(err.response.data.message);
    }
  }
  return (
    <>
      <nav className="navbar bg-white px-5 py-4 d-flex justify-content-between align-items-center">
        <div className="display-flex align-items-center gap-2">
          <img src={assets.logo} alt="logo image" height={32} width={32} />
          <span className="fw-bold fs-4 text-dark">Authify</span>
        </div>
        {userData ? (
          <div className="position-relative" ref={dropdownRef}>
            <div className="bg-dark text-white rounded-circle d-flex justify-content-center align-items-center"
              style={{
                width: "40px",
                height: "40px",
                cursor: "pointer",
                userSelect: 'none'
              }}
              onClick={() => setDropdownOpen((prev) => !prev)}>
              {userData.name[0].toUpperCase()}
            </div>
            {dropdown && (
              <div className="position-absolute shadow bg-white rounded p-2"
                style={{
                  top: "50px",
                  right: 0,
                  zIndex: 100
                }}>
                {!userData.isAccountVerified && (
                  <div className="dropdown-item py-1 px-2" style={{ cursor: "pointer" }} onClick={sendVerifyOtp}>
                    Verify Email
                  </div>
                )}
                <div className="dropdown-item py-1 px-2 text-danger" style={{ cursor: "pointer" }}onClick={handleLogout}>LogOut</div>
              </div>
            )}
          </div>
        ) : (
          <div className="btn btn-outline-dark rounded-pill" onClick={() => navigate('/login')} >Login <i className="bi bi-arrow-right ms-2"></i></div>

        )}
      </nav>
    </>
  )
}
