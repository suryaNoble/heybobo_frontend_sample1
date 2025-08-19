import React, { useState, useRef } from "react";
import OtpInput from "react-otp-input";
import { Link, useLocation, useNavigate } from "react-router-dom";

import Logo from "../logo/Logo";
import "./OtpVerification.css";
import ImageComponent from "../imageComponent/ImageComponent";
import { isAxiosError } from "axios";
import api from "../../api";

interface Otp {
  otpOne: string;
  otpTwo: string;
  otpThree: string;
  otpFour: string;
}

const OtpVerification: React.FC = () => {
  // const [otp, setOtp] = useState<string>('');
  const [success, setSucess] = useState<string>("");
  const [error, setError] = useState<string>("");
  const [otp, setOtp] = useState<Otp>({
    otpOne: "",
    otpTwo: "",
    otpThree: "",
    otpFour: "",
  });

  const navigate = useNavigate();
  const location = useLocation();
  const mobile: string = location.state;

  const inputRefs: any = {
    otpOne: useRef<HTMLInputElement>(null),
    otpTwo: useRef<HTMLInputElement>(null),
    otpThree: useRef<HTMLInputElement>(null),
    otpFour: useRef<HTMLInputElement>(null),
  };

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const { name, value } = e.target;

    if (!/^[0-9]?$/.test(value)) return; // Accept only single digits

    setOtp((prev) => ({ ...prev, [name]: value }));

    const keys = Object.keys(inputRefs);
    const currentIndex = keys.indexOf(name);

    if (value && value.length === 1) {
      // Move to next input if filled
      const nextKey = keys[currentIndex + 1];
      if (nextKey && inputRefs[nextKey]?.current) {
        inputRefs[nextKey].current?.focus();
      }
    } else if (!value) {
      // Move to previous input on backspace
      const prevKey = keys[currentIndex - 1];
      if (prevKey && inputRefs[prevKey]?.current) {
        inputRefs[prevKey].current?.focus();
      }
    }
  };

  const otpString: string = Object.values(otp).join("");
  // console.log(otpString);

  // handlesubmit function
  const handleSubmit = async (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    if (otpString.length < 4) {
      setError("Please enter the otp fully");
      setTimeout(() => {
        setError("");
        setOtp({
          otpOne: "",
          otpTwo: "",
          otpThree: "",
          otpFour: "",
        });
      }, 3500);
    } else {
      try {
        const res = await api.post("user/verifyotp", {
          phone: `+91${mobile}`,
          otp: otpString,
        });

        if (res.status === 200) {
          // alert(res.data.message);
          setSucess(res.data.message);
          setTimeout(() => {
            navigate("/user-verification", {
              state: {
                mobile: `+91${mobile}`,
              },
            });
          }, 2000);
        }
      } catch (error: unknown) {
        if (isAxiosError(error)) {
          const errorMessage =
            error.response?.data?.message || "Something went wrong";
          console.error("Axios error:", errorMessage);
          setError(errorMessage);
          setTimeout(() => {
            setError("");
          }, 2000);
        } else if (error instanceof Error) {
          console.error("General error:", error.message);
          setError("Unexpected error occurred: " + error.message);
          setTimeout(() => {
            setError("");
          }, 2000);
        } else {
          setError("An unknown error occurred.");
          setTimeout(() => {
            setError("");
          }, 2000);
        }
      }
    }
  };

  return (
    <div className="min-h-screen flex flex-col items-center justify-center px-4 ">
      {/* Logo Section */}
      <div className="top-50 left-0 w-full bg-white z-50 ">
        <div className="w-full max-w-[1250px] mx-auto">
          <Logo />
        </div>
      </div>

      <div className="w-full max-w-7xl flex flex-col lg:flex-row justify-between gap-8 px-4 shadow-[0_4px_6px_-1px_rgba(0,0,0,0.1),0_2px_4px_-2px_rgba(255,0,0,0.5)]">
        <div className="w-full lg:w-[500px] flex mt-10 justify-evenly p-10 ">
          <div className="w-full">
            {/* otp form */}
            <form action="" onSubmit={handleSubmit}>
              <h1 className="text-4xl font-bold mb-3">OTP Verification</h1>
              <p className="text-lg text-gray-600 mb-0">
                Please enter the OTP sent to{" "}
              </p>
              <span className="flex gap-2 mb-4">
                <p>+91 9048027870</p>
                <Link
                  to="/login"
                  className="text-decoration-none"
                  style={{ color: "#42A05D" }}
                >
                  Edit
                </Link>
              </span>

              {/* Otp Input */}
              <div className="relative mb-6  p-0 rounded-md max-w-md mx-auto">
                <div className="flex justify-between gap-4 w-full max-w-md mx-auto">
                  {Object.keys(otp).map((key, idx) => (
                    <input
                      key={key}
                      name={key}
                      ref={inputRefs[key as keyof typeof inputRefs]}
                      value={otp[key as keyof typeof otp]}
                      onChange={handleChange}
                      maxLength={1}
                      className="w-[78px] h-[50px] text-xl text-center border border-gray-300 focus:ring-green-600 focus:border-green-600 rounded-full focus:outline-none focus:ring-2 shadow-[0_4px_6px_-1px_rgba(0,0,0,0.1),0_2px_4px_-2px_rgba(255,0,0,0.5)]
"
                      type="text"
                      inputMode="numeric"
                      placeholder="--"
                    />
                  ))}
                </div>

                {error && (
                  <div className="text-red-600 text-sm mt-2 ml-2">{error}</div>
                )}
                {success && (
                  <div className="text-green-600 text-xl mt-1 flex ml-2">
                    {success}
                  </div>
                )}
              </div>

              {/* verify Button */}
              <button
                type="submit"
                className="cursor-pointer w-full bg-green-600 text-white rounded-full py-3 px-4 text-lg font-medium shadow hover:bg-green-700 transition shadow-xl"
              >
                <div className="flex justify-between items-center px-2 ">
                  <span>Verify OTP</span>
                  <i className="bi bi-arrow-right text-white"></i>
                </div>
              </button>
            </form>
          </div>
        </div>

        {/* Image Section */}
        <div className="w-full p-4 lg:w-[700px] flex justify-center">
          <ImageComponent />
        </div>
      </div>
    </div>
  );
};

export default OtpVerification;
