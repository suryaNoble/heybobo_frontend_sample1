import React, { useEffect, useState } from "react";
import api from "../../api";
import { useNavigate } from "react-router-dom";

const Dashboard = () => {
  const [userData, setUserData] = useState(null);

  const navigate = useNavigate()
  const accessToken = localStorage.getItem('accessToken')

  const fetchProtectedData = async () => {
    try {
      const res = await api.get("user/userdata"); // this will automatically attach token
      console.log("Fetched data", res.data);
      setUserData(res.data);
    } catch (error) {
      console.error("Fetching protected data failed:", error);
    }
  };

  useEffect(() => {
    fetchProtectedData();
  }, [accessToken]);


  const handleLogout = () => {
    localStorage.removeItem('accessToken')
    navigate('/login', { replace: true }) // this is key
  }

  return (
    <div>
      <h2>Dashboard</h2>
      {userData ? (
        <pre>{JSON.stringify(userData, null, 2)}</pre>
      ) : (
        "Loading..."
      )}

      <button onClick={handleLogout}>Logout</button>
    </div>
  );
};

export default Dashboard;
