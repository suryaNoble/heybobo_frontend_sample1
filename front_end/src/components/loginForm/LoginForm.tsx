import React, { useState, type ChangeEvent } from "react";
import { Link, useNavigate } from "react-router-dom";

// importing components
import Logo from "../logo/Logo";
import "./LoginForm.css";
import ImageComponent from "../imageComponent/ImageComponent";
import { isAxiosError } from "axios";
import api from "../../api";

const LoginForm = () => {
  // useNavigation initializing
  const navigate = useNavigate();

  // intializing the states
  const [mobile, setMobile] = useState<string>("");
  const [loading, setLoading] = useState<boolean>(false);
  const [success, setSucess] = useState<string>("");
  const [error, setError] = useState<string>("");

  // handling the values
  const handleChange = (e: ChangeEvent<HTMLInputElement>) => {
    const value = e.target.value;

    // Allow only digits
    if (!/^\d*$/.test(value)) {
      setError("Only numbers are allowed");
    } else if (value.length > 10) {
      setError("Please enter the correct mobile number");
      setTimeout(() => {
        // setMobile('')
        setError("");
      }, 3500);
    } else {
      setError("");
    }

    setMobile(value);
  };

  // // handlesubmit function
  const handleSubmit = async (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    if (!/^\d{10}$/.test(mobile)) {
      setError("Please enter a valid 10-digit mobile number");
      setTimeout(() => {
        setError("");
      }, 2000);
      return;
    } else if (mobile.length === 0) {
      setError("Please enter your mobile number");
      return;
    }
    const res = await api.post("/user/createaccount", {
      phone: `+91${mobile}`,
    });
    if (res?.data?.status === "success") {
      console.log(res.data);
      setSucess(res.data.message);
      localStorage.setItem("accessToken", res?.data?.accessToken);
      setTimeout(() => {
        navigate("/");
      }, 2000);
    } else {
      // alert(res.data.message);
      setSucess(res.data.message);
      setTimeout(() => {
        navigate("/otp-verification", {
          state: mobile,
        });
      }, 2000);
    }
    setError("");
  };

  return (
    <div className="min-h-screen flex flex-col items-center justify-center px-4">
      {/* Logo Section */}
      <div className="top-50 left-0 w-full bg-white z-50 ">
        <div className="w-full max-w-[1250px] mx-auto">
          <Logo />
        </div>
      </div>

      {/* Login + Image Section */}
      <div className="w-full max-w-7xl flex flex-col lg:flex-row items-center justify-between gap-8 px-4 shadow-[0_4px_6px_-1px_rgba(0,0,0,0.1),0_2px_4px_-2px_rgba(255,0,0,0.5)]">
        {/* Form Section */}
        <div className="w-full lg:w-[500px] flex justify-center p-10">
          <div className="w-full">
            <form onSubmit={handleSubmit}>
              <h1 className="text-4xl font-bold mb-3">Login</h1>
              <p className="text-lg text-gray-600 mb-6">
                Easily track when users log in to understand platform engagement
                over time.
              </p>

              {/* Input Field */}
              <div className="relative mb-6">
                <input
                  type="text"
                  id="mobile"
                  placeholder=" "
                  value={mobile}
                  onChange={handleChange}
                  className={`peer block w-full rounded-full bg-white px-4 pt-5 pb-2 text-xl gap-5 text-gray-900 placeholder-transparent shadow-[0_4px_6px_-1px_rgba(0,0,0,0.1),0_2px_4px_-2px_rgba(255,0,0,0.5)]
              ${
                error
                  ? "input-error input-error-border focus:ring-red-600"
                  : "border border-gray-300 focus:ring-green-600 focus:border-green-600"
              }
              focus:outline-none focus:ring-1`}
                />
                <label
                  htmlFor="mobile"
                  className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-500 text-sm bg-white px-1 transition-all duration-200
              peer-placeholder-shown:top-1/2 peer-placeholder-shown:text-base peer-placeholder-shown:text-gray-400
              peer-focus:top-0 peer-focus:text-sm peer-focus:text-gray-600"
                >
                  Start With Mobile Number
                </label>
                {error && (
                  <div className="text-red-600 text-sm mt-1 flex ml-2">
                    {error}
                  </div>
                )}
                {success && (
                  <div className="text-green-600 text-xl mt-1 flex ml-2">
                    {success}
                  </div>
                )}
              </div>

              {/* Continue Button */}
              <button
                type="submit"
                disabled={mobile.length === 0}
                className="w-full bg-green-600 cursor-pointer text-white rounded-full py-3 px-4 text-lg font-medium shadow hover:bg-green-700 transition disabled:cursor-not-allowed shadow-xl"
              >
                <div className="flex items-center justify-between px-2">
                  <span>Continue</span>
                  <svg
                    xmlns="http://www.w3.org/2000/svg"
                    fill="none"
                    viewBox="0 0 24 24"
                    strokeWidth={1.5}
                    stroke="currentColor"
                    className="size-6"
                  >
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      d="M13.5 4.5 21 12m0 0-7.5 7.5M21 12H3"
                    />
                  </svg>
                </div>
                {/* loading state */}
                {/* <div className="flex items-center justify-center gap-2">
                  {loading ? (
                    <svg
                      className="animate-spin h-5 w-5 text-white"
                      xmlns="http://www.w3.org/2000/svg"
                      fill="none"
                      viewBox="0 0 24 24"
                    >
                      <circle
                        className="opacity-25"
                        cx="12"
                        cy="12"
                        r="10"
                        stroke="currentColor"
                        strokeWidth="4"
                      ></circle>
                      <path
                        className="opacity-75"
                        fill="currentColor"
                        d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4z"
                      ></path>
                    </svg>
                  ) : (
                    <>
                      <span>Continue</span>
                      <svg
                        xmlns="http://www.w3.org/2000/svg"
                        className="w-6 h-6"
                        fill="none"
                        viewBox="0 0 24 24"
                        strokeWidth={1.5}
                        stroke="currentColor"
                      >
                        <path
                          strokeLinecap="round"
                          strokeLinejoin="round"
                          d="M13.5 4.5 21 12m0 0-7.5 7.5M21 12H3"
                        />
                      </svg>
                    </>
                  )}
                </div> */}
              </button>
            </form>

            {/* Divider */}
            <div className="flex items-center my-6">
              <hr className="flex-grow border-gray-300" />
              <span className="mx-3 text-gray-500 text-sm">
                or continue with
              </span>
              <hr className="flex-grow border-gray-300" />
            </div>

            {/* Google Button */}
            <button
              type="submit"
              className="cursor-pointer w-full bg-gray-800 text-white rounded-full py-3 px-4 text-lg font-medium shadow hover:bg-gray-900 transition"
            >
              <div className="flex items-center justify-center">
                <i className="bi bi-google"></i>
                <span className="ml-3">Login with Google</span>
              </div>
            </button>

            {/* Terms */}
            <div className="mt-6 text-center text-sm text-gray-600">
              <p>By continuing you agree to our</p>
              <p>
                <Link
                  to="https://heybobo.ai/privacy-policy/"
                  target="_blank"
                  className="text-green-600 hover:underline"
                >
                  Terms of Use
                </Link>
                <span className="mx-1">and</span>
                <Link
                  to="https://heybobo.ai/privacy-policy/"
                  target="_blank"
                  className="text-green-600 hover:underline"
                >
                  Privacy Policy
                </Link>
              </p>
            </div>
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

export default LoginForm;
