import axios from 'axios';
import React, { useState, useRef } from 'react';

// import jwt from 'jsonwebtoken';
import { useAppContext } from '../context/AppContext';
import toast from 'react-hot-toast';
 const Otp = () => {
    const [otpDigits, setOtpDigits] = useState(["", "", "", ""]);
    const inputRefs = useRef([]); // store refs for each input
    const {navigate, registeredEmail, registeredName, registeredPass,setShowUserLogin,setuser } = useAppContext();

    const handleChange = (index, value) => {
        if (/^[0-9]?$/.test(value)) {
            const newOtp = [...otpDigits];
            newOtp[index] = value;
            setOtpDigits(newOtp);

            if (value && index < otpDigits.length - 1) {
                inputRefs.current[index + 1].focus(); // move to next input
            }
        }
    };

    const handleKeyDown = (index, e) => {
        if (e.key === "Backspace" && !otpDigits[index] && index > 0) {
            inputRefs.current[index - 1].focus(); // move to previous input
        }
    };

    const verify = async (event) => {
        event.preventDefault();
        const finalOtp = otpDigits.join(""); // combine into one variable
        console.log("OTP:", finalOtp);
        // Here you can add your verification logic, e.g., sending the OTP to the server
        
        console.log("Decoded OTP:", finalOtp);
        const {data} = await axios.post('/api/user/verify', { otp: finalOtp });
        
        console.log("Response from server user is verified:", data.success);
        if (data.success) {
           
            console.log("OTP verified successfully");
            const {data} = await axios.post('/api/user/register', { name: registeredName, email: registeredEmail, password: registeredPass });
            if (!data.success) {
                console.error("User registration failed:", data.message);
                toast.error(data.message);
                return;
            }else{
                console.log("User registered successfully:", data);
                // You can redirect or show a success message here
                 setuser(data.user)
                 setShowUserLogin(false);
                navigate("/");
                
                return toast.success("OTP verified successfully, User registered successfully");
            }
            
            
            // You can redirect or show a success message here
        } else {
            toast.error(data.message);
            // Handle verification failure
            console.error("OTP verification failed:", data.message);
            return false;
        }
        
    };

    return (
         <div className="fixed inset-0 flex items-center justify-center bg-black">
    <div className="flex flex-col items-center md:max-w-[423px] w-[380px] bg-white rounded-2xl shadow-lg p-6 sm:p-10">
     
        <div className="flex flex-col items-center md:max-w-[423px] w-[380px] bg-white rounded-2xl shadow-lg p-6 z-50 sm:p-10">
            <p className="text-2xl font-semibold text-gray-900">Email Verify OTP</p>
            <p className="mt-2 text-sm text-gray-900/90 text-center">
                Enter the 4-digit code sent to your email ID.
            </p>

            <div className="grid grid-cols-4 gap-2 sm:gap-3 w-11/12 mt-8">
                {otpDigits.map((digit, index) => (
                    <input
                        key={index}
                        type="text"
                        maxLength="1"
                        value={digit}
                        ref={(el) => (inputRefs.current[index] = el)}
                        onChange={(e) => handleChange(index, e.target.value)}
                        onKeyDown={(e) => handleKeyDown(index, e)}
                        className="w-full h-12 bg-indigo-50 text-gray-900 text-xl rounded-md outline-none text-center"
                    />
                ))}
            </div>

            <button
                onClick={verify}
                type="button"
                className="mt-8 w-full max-w-80 h-11 rounded-full text-white text-sm bg-indigo-500 hover:opacity-90 transition-opacity"
            >
                Verify Email
            </button>
        </div>
    </div>
  </div>
    );
};

export default Otp;
