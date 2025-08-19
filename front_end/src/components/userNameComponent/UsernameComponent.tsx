import React, { useState, type ChangeEvent } from "react";

import Logo from "../logo/Logo";
import { Link, useLocation, useNavigate } from "react-router-dom";
import ImageComponent from "../imageComponent/ImageComponent";
import { isAxiosError } from "axios";
import api from "../../api";

const UsernameComponent = () => {
  // initalizing the states
  const [name, setName] = useState<string>("");
  const [error, setError] = useState<string>("");
  const [success, setSucess] = useState<string>("");

  const navigate = useNavigate();
  const location = useLocation();
  const mobile: string = location.state.mobile;

  // handling the values in a function
  const handleChange = (event: ChangeEvent<HTMLInputElement>) => {
    const value = event.target.value;
    setName(value);
  };

  // handlesubmit function
  const handleSubmit = async (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    if (name === "") {
      setError("Please enter your name");
      setTimeout(() => {
        setName("");
        setError("");
      }, 3500);
    } else {
      try {
        const res = await api.post("user/createuser", {
          name,
          mobile,
        });
        console.log(res);
        if (res.status === 200) {
          // alert(res.data.message);
          setSucess(res.data.message);
          localStorage.setItem("accessToken", res?.data?.accessToken);
          setTimeout(() => {
            navigate("/");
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
    <div className="min-h-screen flex flex-col items-center justify-center px-4">
      {/* Logo Section */}
      <div className="top-50 left-0 w-full bg-white z-50 ">
        <div className="w-full max-w-[1250px] mx-auto">
          <Logo />
        </div>
      </div>

      <div className="w-full max-w-7xl flex flex-col lg:flex-row justify-between gap-8 px-4 shadow-[0_4px_6px_-1px_rgba(0,0,0,0.1),0_2px_4px_-2px_rgba(255,0,0,0.5)]">
        <div className="w-full lg:w-[500px] flex mt-10 justify-evenly p-10">
          <div className="w-full">
            {/* username form */}
            <form onSubmit={handleSubmit}>
              <h1 className="text-4xl font-bold mb-3 ">Hey There!</h1>
              <p className="text-lg text-gray-600 mb-6">
                Let us know your name - we wanna call you the right way!
              </p>

              {/* Input Field */}

              <div className="relative mb-6">
                <input
                  type="text"
                  id="mobile"
                  placeholder=" "
                  value={name}
                  onChange={handleChange}
                  //   shadow-md shadow-gray-400
                  className={`peer block w-full rounded-full bg-white px-4 pt-5 pb-2 text-sm text-gray-900 placeholder-transparent shadow-[0_4px_6px_-1px_rgba(0,0,0,0.1),0_2px_4px_-2px_rgba(255,0,0,0.5)]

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
       peer-placeholder-shown:top-1/2
       peer-placeholder-shown:text-base
       peer-placeholder-shown:text-gray-400
       peer-focus:top-0
       peer-focus:text-sm
       peer-focus:text-gray-600"
                >
                  Your Full Name
                </label>

                {error && (
                  <div className="text-red-600 text-sm mt-1 flex ml-2 ">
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
                className="cursor-pointer w-full bg-green-600 text-white rounded-full py-3 px-4 text-lg font-medium shadow hover:bg-green-700 transition shadow-xl"
              >
                <div className="flex items-center justify-between px-2">
                  <span>Continue</span>
                  {/* <i className="bi bi-arrow-right text-white"></i> */}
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
              </button>
            </form>
          </div>
        </div>

        {/* Image Section */}
        <div className="w-full lg:w-[700px] p-4 flex justify-center">
          <ImageComponent />
        </div>
      </div>
    </div>
  );
};

export default UsernameComponent;
