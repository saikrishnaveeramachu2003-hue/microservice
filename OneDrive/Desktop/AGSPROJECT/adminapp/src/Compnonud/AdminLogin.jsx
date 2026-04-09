import React, { useState, useEffect } from "react";
import axios from "axios";
import { useNavigate } from "react-router-dom";
import { ToastContainer, toast } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";

import API from "../Apis";
import {
  FaUser,
  FaLock,
  FaEnvelope,
  FaEye,
  FaEyeSlash,
  FaArrowLeft
} from "react-icons/fa";



export default function AdminLogin() {
  const navigate = useNavigate();
  const [step, setStep] = useState("login");
  const [showPassword, setShowPassword] = useState(false);
  const [loading, setLoading] = useState(false);

  const [form, setForm] = useState({
    username: "",
    email: "",
    password: "",
    otp: "",
  });

  const handleChange = (e) =>
    setForm({ ...form, [e.target.name]: e.target.value });

  const login = async () => {
    setLoading(true);
    try {
      const res = await axios.post(`${API}/admin/login`, form);
      if (res.data === "LOGIN SUCCESS") {
        toast.success("Login Successful");
        setTimeout(() => navigate("/home"), 1000);
      } else toast.warning(res.data);
    } catch {
      toast.error("Server Error");
    } finally {
      setLoading(false);
    }
  };

  const register = async () => {
    setLoading(true);
    try {
      const res = await axios.post(`${API}/admin/register`, form);
      toast.success(res.data);
      setStep("otp");
    } catch (err) {
      toast.error(err.response?.data || "Registration failed");
    } finally {
      setLoading(false);
    }
  };

  const verifyOtp = async () => {
    try {
      const res = await axios.post(`${API}/admin/verify`, {
        email: form.email,
        otp: form.otp,
      });
      toast.success(res.data);
      setStep("waiting");
    } catch {
      toast.error("Invalid OTP");
    }
  };

  return (
    <div className="hero">
      <ToastContainer theme="colored" />

      <div className="overlay"></div>

      <div className="card">

        {step !== "login" && (
          <div className="back" onClick={() => setStep("login")}>
            <FaArrowLeft /> Back
          </div>
        )}

        <h1>SSS Institute Admin Portal</h1>
        <p className="subtitle">Secure Educational Management System</p>

        {step === "login" && (
          <>
            <Input icon={<FaUser />} name="username" placeholder="Username" onChange={handleChange}/>
            <PasswordInput
              name="password"
              placeholder="Password"
              showPassword={showPassword}
              toggle={() => setShowPassword(!showPassword)}
              onChange={handleChange}
            />
            <button onClick={login}>
              {loading ? "Authenticating..." : "Login Securely"}
            </button>
            <div className="bottom">
              New Admin? <span onClick={() => setStep("register")}>Register</span>
            </div>
          </>
        )}

        {step === "register" && (
          <>
            <Input icon={<FaUser />} name="username" placeholder="Username" onChange={handleChange}/>
            <Input icon={<FaEnvelope />} name="email" placeholder="Email" onChange={handleChange}/>
            <PasswordInput
              name="password"
              placeholder="Password"
              showPassword={showPassword}
              toggle={() => setShowPassword(!showPassword)}
              onChange={handleChange}
            />
            <button onClick={register}>Register</button>
          </>
        )}

        {step === "otp" && (
          <>
            <Input name="otp" placeholder="Enter OTP" onChange={handleChange}/>
            <button onClick={verifyOtp}>Verify OTP</button>
          </>
        )}

        {step === "waiting" && (
          <p className="waiting">
            OTP Verified ✅ <br/>
            Awaiting Director Approval...
          </p>
        )}
      </div>

      <style>{css}</style>
    </div>
  );
}

const Input = ({ icon, ...props }) => (
  <div className="input">
    {icon && <span className="icon">{icon}</span>}
    <input {...props}/>
  </div>
);

const PasswordInput = ({ showPassword, toggle, ...props }) => (
  <div className="input">
    <FaLock className="icon"/>
    <input type={showPassword ? "text" : "password"} {...props}/>
    <span className="icon eye" onClick={toggle}>
      {showPassword ? <FaEyeSlash/> : <FaEye/>}
    </span>
  </div>
);

const css = `
*{margin:0;padding:0;box-sizing:border-box;font-family:Poppins,sans-serif;}

.hero{
  height:100vh;
  background:url("https://c8.alamy.com/comp/2H37ET9/admin-login-sign-made-of-wood-on-a-table-2H37ET9.jpg") no-repeat center center/cover;
  position:relative;
  display:flex;
  justify-content:center;
  align-items:center;
}

.overlay{
  position:absolute;
  width:100%;
  height:100%;
  background:linear-gradient(135deg,rgba(0,0,0,0.7),rgba(25,42,86,0.8));
}

.card{
  position:relative;
  z-index:2;
  width:400px;
  padding:45px 35px;
  border-radius:20px;
  background:rgba(255,255,255,0.1);
  backdrop-filter:blur(15px);
  border:1px solid rgba(255,255,255,0.2);
  text-align:center;
  color:white;
  box-shadow:0 20px 50px rgba(0,0,0,0.6);
}

.card h1{
  margin-bottom:5px;
}

.subtitle{
  font-size:13px;
  margin-bottom:25px;
  opacity:0.8;
}

.back{
  position:absolute;
  left:20px;
  top:20px;
  cursor:pointer;
  font-size:14px;
}

.input{
  display:flex;
  align-items:center;
  background:rgba(255,255,255,0.2);
  padding:12px;
  border-radius:10px;
  margin-bottom:18px;
}

.input input{
  border:none;
  background:transparent;
  outline:none;
  flex:1;
  margin-left:10px;
  color:white;
}

.icon{color:#ffd369;}
.eye{cursor:pointer;}

button{
  width:100%;
  padding:12px;
  border:none;
  border-radius:10px;
  background:#ffd369;
  font-weight:600;
  cursor:pointer;
}

button:hover{
  background:#ffb703;
}

.bottom{margin-top:15px;font-size:14px;}
.bottom span{color:#ffd369;cursor:pointer;}
.waiting{margin-top:20px;font-size:15px;}
`;