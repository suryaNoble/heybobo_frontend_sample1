// // import React, { useEffect, useState } from "react";
// // import api from "../../api";
// // import { useNavigate } from "react-router-dom";

// // const Dashboard = () => {
// //   const [userData, setUserData] = useState(null);

// //   const navigate = useNavigate()
// //   const accessToken = localStorage.getItem('accessToken')

// //   const fetchProtectedData = async () => {
// //     try {
// //       const res = await api.get("user/userdata"); // this will automatically attach token
// //       console.log("Fetched data", res.data);
// //       setUserData(res.data);
// //     } catch (error) {
// //       console.error("Fetching protected data failed:", error);
// //     }
// //   };

// //   useEffect(() => {
// //     fetchProtectedData();
// //   }, [accessToken]);

// //   const handleLogout = () => {
// //     localStorage.removeItem('accessToken')
// //     navigate('/login', { replace: true }) // this is key
// //   }

// //   return (
// //     <div>
// //       <h2>Dashboard</h2>
// //       {userData ? (
// //         <pre>{JSON.stringify(userData, null, 2)}</pre>
// //       ) : (
// //         "Loading..."
// //       )}

// //       <button onClick={handleLogout}>Logout</button>
// //     </div>
// //   );
// // };

// // export default Dashboard;

// import React, { useEffect, useState } from "react";
// import api from "../../api";
// import { useNavigate } from "react-router-dom";
// import Card from "./Card"; // adjust the path if Card is in another file

// const Dashboard = () => {
//   const [userData, setUserData] = useState(null);
//   const navigate = useNavigate();
//   const accessToken = localStorage.getItem("accessToken");

//   const fetchProtectedData = async () => {
//     try {
//       const res = await api.get("user/userdata");
//       setUserData(res.data);
//     } catch (error) {
//       console.error("Fetching protected data failed:", error);
//     }
//   };

//   useEffect(() => {
//     fetchProtectedData();
//   }, [accessToken]);

//   const handleLogout = () => {
//     localStorage.removeItem("accessToken");
//     navigate("/login", { replace: true });
//   };

//   // Handler for the Go button - you can customize navigation or logic here
//   const handleGoClick = (index: number) => {
//     alert(`Go button clicked for card #${index + 1}`);
//     // e.g., navigate(`/details/${index}`) if you want routing
//   };

//   // Create an array of 12 card titles (or generic titles)
//   const cardTitles = Array.from(
//     { length: 12 },
//     (_, i) => `Card Title ${i + 1}`
//   );

//   return (
//     <div>
//       {/* <h2>Dashboard</h2> */}
//       {userData ? <pre>{JSON.stringify(userData, null, 2)}</pre> : "Loading..."}

//       <div style={{ display: "flex", flexWrap: "wrap" }}>
//         {cardTitles.map((title, index) => (
//           <Card
//             key={index}
//             title={title}
//             onGoClick={() => handleGoClick(index)}
//           />
//         ))}
//       </div>

//       <button onClick={handleLogout}>Logout</button>
//     </div>
//   );
// };

// export default Dashboard;

import React, { useEffect, useState } from "react";
// Replaced `useNavigate` with a standard redirect for broader compatibility
import { Home, LogOut } from "lucide-react";
import api from "../../api"; // Adjust the import path as necessary

// Mock API object to resolve the compilation error.
// This simulates the behavior of the original API call using your sample data.

// Main Dashboard component
const Dashboard = () => {
  // State to hold user data fetched from the API
  const [userData, setUserData] = useState(null);
  // State to manage the active view. `null` means dashboard view, a card object means details view.
  const [selectedCard, setSelectedCard] = useState(null);
  const accessToken = localStorage.getItem("accessToken");
  const fetchProtectedData = async () => {
    try {
      const res = await api.get("module/getmodules"); // this will automatically attach token
      console.log("Fetched data", res.data);
      // setUserData(res.data);
    } catch (error) {
      console.error("Fetching protected data failed:", error);
    }
  };

  useEffect(() => {
    fetchProtectedData();
  }, [accessToken]);

  // Function to handle user logout
  const handleLogout = () => {
    // Remove the access token from local storage
    localStorage.removeItem("accessToken");
    // Navigate the user to the login page, replacing the current history entry
    window.location.replace("/login");
  };

  // Function to handle viewing card details
  const handleViewDetails = (card) => {
    setSelectedCard(card);
  };

  // The new data you provided for the 12 cards
  const cardData = [
    {
      title: "Grooming & Lifestyle Module Overview",
      description:
        "This module is designed to enhance your overall appearance, confidence, and daily lifestyle habits. It provides personalized grooming tips, visual analysis tools, and lifestyle planning to help you look and feel your best.",
    },
    {
      title: "Fitness and Skill Development Module",
      description:
        "This module is designed to enhance your physical fitness, sports performance, and skill development through personalized plans, real-time feedback, and smart visual analysis. Whether you're a beginner or an athlete, this module adapts to your needs.",
    },
    {
      title: "Health Module",
      description:
        "This all-in-one health management system empowers users to monitor, manage, and improve their physical and mental well-being. It supports daily health habits, chronic conditions, emergency care, and personalized wellness based on age, gender, or medical history",
    },
    {
      title: "Dietary Module: Comprehensive Core Features",
      description:
        "The Dietary Module helps users make smarter food choices by offering personalized meal planning, nutrition tracking, and grocery support. Whether you’re managing health conditions, aiming for fitness goals, or following dietary restrictions, this module adapts to your unique needs.",
    },
    {
      title: "Tutoring Module",
      description:
        "This all-in-one tutoring platform delivers interactive, adaptive, and personalized learning experiences across all ages and skill levels. Whether you’re a student, a parent, or a teacher, this module supports academic success, career planning, and lifelong learning.",
    },
    {
      title: "Counsellor Module",
      description:
        "This module offers a safe, personalized, and confidential space to support mental well-being. Whether you’re dealing with daily stress, serious emotional challenges, or navigating career and family concerns, the Counsellor Module provides expert-backed tools, real-time support, and self-guided solutions.",
    },
    {
      title: "Storytelling Module",
      description:
        "This module transforms storytelling into a dynamic and engaging experience. Whether you're a child enjoying bedtime tales, a teen exploring inspiring content, or an adult seeking knowledge through stories, it adapts to your mood, interests, and learning style.",
    },
    {
      title: "Handyman and DIY Module",
      description:
        "This module connects users with trusted handymen or guides them through DIY projects with professional-grade tools, step-by-step support, and smart planning. Whether you're fixing a faucet or planning a full renovation, this module makes it easier, safer, and more efficient.",
    },
    {
      title: "Community Module",
      description:
        "The Community Module is designed to strengthen connections, streamline community operations, and promote shared well-being within residential complexes, apartment societies, and local networks. It combines social engagement tools with smart community management features, all in one platform.",
    },
    {
      title: "Seniors and Senior Living Module",
      description:
        "This module is thoughtfully designed to enhance the quality of life, safety, health, and happiness of senior citizens. It combines digital health tools, emotional support systems, and connection platforms to ensure that aging is dignified, independent, and full of joy.",
    },
    {
      title: "Business Module",
      description:
        "This module is a smart workplace operating system that enhances productivity, streamlines communication, and boosts employee engagement — all while reducing manual overhead. It offers tailored experiences for both leaders and team members to ensure adoption and results across all levels.",
    },
    {
      title: "Stock Market Module",
      description:
        "This module offers intelligent, real-time access to stock market data and investment tools, combining financial analytics with conversational simplicity. It's built to help users track trends, make informed decisions, and stay ahead of market movements.",
    },
  ];

  // Conditional rendering based on the selectedCard state
  if (selectedCard) {
    return (
      <div className="flex flex-col items-center justify-center min-h-screen bg-gray-100 dark:bg-gray-900 text-gray-900 dark:text-gray-100 p-4 sm:p-8 text-center">
        <h1 className="text-4xl sm:text-5xl font-extrabold text-blue-600 dark:text-blue-400 mb-8">
          {selectedCard.title}
        </h1>
        <button
          onClick={() => setSelectedCard(null)}
          className="px-6 py-3 bg-blue-500 hover:bg-blue-600 text-white rounded-full font-semibold shadow-lg transition-all duration-300 transform hover:scale-105"
        >
          &larr; Go Back to Dashboard
        </button>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gray-100 dark:bg-gray-900 text-gray-900 dark:text-gray-100 font-sans p-4 sm:p-8">
      {/* Navbar with centered title and logout button */}
      <nav className="flex items-center justify-between p-4 bg-white dark:bg-gray-800 rounded-2xl shadow-lg mb-8">
        <div className="flex items-center gap-2">
          <Home size={24} className="text-blue-500" />
          <h1 className="text-2xl font-bold text-gray-800 dark:text-gray-200">
            Dashboard
          </h1>
        </div>
        <button
          onClick={handleLogout}
          className="flex items-center gap-2 px-4 py-2 text-sm font-semibold rounded-full bg-red-500 hover:bg-red-600 text-white transition-all duration-300"
        >
          <LogOut size={16} />
          Logout
        </button>
      </nav>

      {/* Main content area */}
      <div className="container mx-auto">
        {/* Loading state or user data display */}
        {!userData ? (
          <div className="flex items-center justify-center h-48">
            <div className="animate-spin rounded-full h-16 w-16 border-t-2 border-b-2 border-blue-500"></div>
          </div>
        ) : (
          <div className="space-y-8">
            {/* Main Hero Card */}
            <div className="bg-white dark:bg-gray-800 rounded-2xl shadow-xl p-8 flex flex-col md:flex-row items-center md:items-start space-y-4 md:space-y-0 md:space-x-8">
              <div className="flex-shrink-0">
                <img
                  src={`https://placehold.co/150x150/06b6d4/ffffff?text=User`}
                  alt="User Avatar"
                  className="rounded-full border-4 border-blue-500"
                />
              </div>
              <div className="flex-1 text-center md:text-left">
                <h2 className="text-3xl font-extrabold text-blue-600 dark:text-blue-400 mb-2">
                  Welcome, {userData?.data[0]?.username || "User"}!
                </h2>
                <p className="text-gray-600 dark:text-gray-300 max-w-2xl mx-auto md:mx-0">
                  This is your personal dashboard. It's designed to give you a
                  quick overview of your projects and important information. You
                  can use this space to manage your tasks, track progress, and
                  access key resources.
                </p>
                <div className="mt-6">
                  <button className="px-6 py-3 bg-blue-500 hover:bg-blue-600 text-white rounded-full font-semibold shadow-lg transition-all duration-300 transform hover:scale-105">
                    Get Started
                  </button>
                </div>
              </div>
            </div>

            {/* Grid of 12 smaller cards */}
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
              {cardData.map((card, index) => (
                <div
                  key={index}
                  className="bg-white dark:bg-gray-800 rounded-2xl shadow-md p-6 flex flex-col transition-all duration-300 hover:shadow-xl hover:scale-105"
                >
                  <div className="flex-1">
                    <h3 className="text-xl font-bold text-gray-800 dark:text-gray-200 mb-2">
                      {card.title}
                    </h3>
                    <p className="text-gray-500 dark:text-gray-400 text-sm mb-4">
                      {card.description}
                    </p>
                  </div>
                  <div className="mt-auto">
                    <button
                      onClick={() => handleViewDetails(card)}
                      className="w-full px-4 py-2 text-sm font-medium text-white bg-blue-500 hover:bg-blue-600 rounded-full transition-all duration-300"
                    >
                      View Details
                    </button>
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}
      </div>
    </div>
  );
};

export default Dashboard;
