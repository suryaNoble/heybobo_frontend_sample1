import React from "react"
import { Routes, Route } from "react-router-dom"
import LoginForm from "../components/loginForm/LoginForm"
import OtpVerification from "../components/otpVerification/OtpVerification"
import UsernameComponent from "../components/userNameComponent/UsernameComponent"
import Dashboard from "../components/dashboard/Dashboard"
import ProtectedRoute from "./ProtectedRoute"
import PublicRoute from "./PublicRoute" 

const AppRoutes = () => {
  return (
    <div>
      <Routes>
        <Route
          path="/login"
          element={
            <PublicRoute>
              <LoginForm />
            </PublicRoute>
          }
        />
        <Route
          path="/otp-verification"
          element={
            <PublicRoute>
              <OtpVerification />
            </PublicRoute>
          }
        />
        <Route
          path="/user-verification"
          element={
            <PublicRoute>
              <UsernameComponent />
            </PublicRoute>
          }
        />
        <Route
          path="/"
          element={
            <ProtectedRoute>
              <Dashboard />
            </ProtectedRoute>
          }
        />
      </Routes>
    </div>
  )
}

export default AppRoutes
