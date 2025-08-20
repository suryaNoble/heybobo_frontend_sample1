// import React, { useEffect, useState } from "react";
// import { Home, LogOut } from "lucide-react";
// import api from "../../api"; // Adjust the import path as necessary

// const Dashboard = () => {
//   const [userData, setUserData] = useState(null); // Will hold the array of modules from backend
//   const [selectedCard, setSelectedCard] = useState(null);

//   const accessToken = localStorage.getItem("accessToken");

//   const fetchProtectedData = async () => {
//     try {
//       const res = await api.get("module/getmodules", { withCredentials: true });
//       setUserData(res.data.data); // Set only the modules array
//       console.log("Fetched data", res.data.data);
//     } catch (error) {
//       console.error("Fetching protected data failed:", error);
//       setUserData([]); // fallback to empty array on error
//     }
//   };

//   useEffect(() => {
//     fetchProtectedData();
//   }, [accessToken]);

//   const handleLogout = () => {
//     localStorage.removeItem("accessToken");
//     window.location.replace("/login");
//   };

//   const handleViewDetails = (card) => {
//     setSelectedCard(card);
//   };

//   // Conditional rendering for details view
//   if (selectedCard) {
//     return (
//       <div className="flex flex-col items-center justify-center min-h-screen bg-gray-100 dark:bg-gray-900 text-gray-900 dark:text-gray-100 p-4 sm:p-8 text-center">
//         <h1 className="text-4xl sm:text-5xl font-extrabold text-blue-600 dark:text-blue-400 mb-8">
//           {selectedCard.title}
//         </h1>
//         <button
//           onClick={() => setSelectedCard(null)}
//           className="px-6 py-3 bg-blue-500 hover:bg-blue-600 text-white rounded-full font-semibold shadow-lg transition-all duration-300 transform hover:scale-105"
//         >
//           &larr; Go Back to Dashboard
//         </button>
//       </div>
//     );
//   }

//   return (
//     <div className="min-h-screen bg-gray-100 dark:bg-gray-900 text-gray-900 dark:text-gray-100 font-sans p-4 sm:p-8">
//       {/* Navbar with centered title and logout button */}
//       <nav className="flex items-center justify-between p-4 bg-white dark:bg-gray-800 rounded-2xl shadow-lg mb-8">
//         <div className="flex items-center gap-2">
//           <Home size={24} className="text-blue-500" />
//           <h1 className="text-2xl font-bold text-gray-800 dark:text-gray-200">
//             Dashboard
//           </h1>
//         </div>
//         <button
//           onClick={handleLogout}
//           className="flex items-center gap-2 px-4 py-2 text-sm font-semibold rounded-full bg-red-500 hover:bg-red-600 text-white transition-all duration-300"
//         >
//           <LogOut size={16} />
//           Logout
//         </button>
//       </nav>

//       {/* Main content area */}
//       <div className="container mx-auto">
//         {/* Loading state */}
//         {!userData ? (
//           <div className="flex items-center justify-center h-48">
//             <div className="animate-spin rounded-full h-16 w-16 border-t-2 border-b-2 border-blue-500"></div>
//           </div>
//         ) : (
//           <div className="space-y-8">
//             {/* Main Hero Card */}
//             <div className="bg-white dark:bg-gray-800 rounded-2xl shadow-xl p-8 flex flex-col md:flex-row items-center md:items-start space-y-4 md:space-y-0 md:space-x-8">
//               <div className="flex-shrink-0">
//                 <img
//                   src={`https://placehold.co/150x150/06b6d4/ffffff?text=User`}
//                   alt="User Avatar"
//                   className="rounded-full border-4 border-blue-500"
//                 />
//               </div>
//               <div className="flex-1 text-center md:text-left">
//                 <h2 className="text-3xl font-extrabold text-blue-600 dark:text-blue-400 mb-2">
//                   Welcome, User!
//                 </h2>
//                 <p className="text-gray-600 dark:text-gray-300 max-w-2xl mx-auto md:mx-0">
//                   This is your personal dashboard. It's designed to give you a
//                   quick overview of your projects and important information. You
//                   can use this space to manage your tasks, track progress, and
//                   access key resources.
//                 </p>
//                 <div className="mt-6">
//                   <button className="px-6 py-3 bg-blue-500 hover:bg-blue-600 text-white rounded-full font-semibold shadow-lg transition-all duration-300 transform hover:scale-105">
//                     Get Started
//                   </button>
//                 </div>
//               </div>
//             </div>

//             {/* Grid of card modules */}
//             <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
//               {userData.map((card, index) => (
//                 <div
//                   key={card._id || index}
//                   className="bg-white dark:bg-gray-800 rounded-2xl shadow-md p-6 flex flex-col transition-all duration-300 hover:shadow-xl hover:scale-105"
//                 >
//                   <div className="flex-1">
//                     <h3 className="text-xl font-bold text-gray-800 dark:text-gray-200 mb-2">
//                       {card.title}
//                     </h3>
//                     <p className="text-gray-500 dark:text-gray-400 text-sm mb-4">
//                       {card.description}
//                     </p>
//                   </div>
//                   <div className="mt-auto">
//                     <button
//                       onClick={() => handleViewDetails(card)}
//                       className="w-full px-4 py-2 text-sm font-medium text-white bg-blue-500 hover:bg-blue-600 rounded-full transition-all duration-300"
//                     >
//                       View Details
//                     </button>
//                   </div>
//                 </div>
//               ))}
//             </div>
//           </div>
//         )}
//       </div>
//     </div>
//   );
// };

// export default Dashboard;

import React, { useEffect, useState } from "react";
import { Home, LogOut } from "lucide-react";
import api from "../../api"; // Adjust the import path as necessary

const Dashboard = () => {
  const [modules, setModules] = useState([]);
  const [subscribedModules, setSubscribedModules] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [selectedCard, setSelectedCard] = useState(null);

  const accessToken = localStorage.getItem("accessToken");

  // Fetch all modules and user's subscribed modules
  const fetchAllData = async () => {
    try {
      setLoading(true);
      // Fetch the user's subscribed modules first
      const subscribedRes = await api.get("/module/getuserselectedmodule", {
        withCredentials: true,
      });
      const subscribedModuleIds = subscribedRes.data.data.map(
        (sub) => sub.moduleId._id
      );
      setSubscribedModules(subscribedModuleIds);
      console.log("Subscribed module IDs fetched:", subscribedModuleIds);

      // Then, fetch all available modules
      const modulesRes = await api.get("/module/getmodules", {
        withCredentials: true,
      });
      setModules(modulesRes.data.data);
      console.log("All modules fetched:", modulesRes.data.data);
    } catch (err) {
      console.error("Failed to fetch dashboard data:", err);
      // Display a more user-friendly error message for the dashboard
      setError("Failed to load dashboard data. Please check your connection.");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchAllData();
  }, [accessToken]); // Re-fetch data if the access token changes

  const handleLogout = () => {
    localStorage.removeItem("accessToken");
    window.location.replace("/login");
  };

  const handleSubscribe = async (moduleId) => {
    try {
      setLoading(true);
      const newModuleIds = [...subscribedModules, moduleId];

      const res = await api.post(
        "/module/selectedmodule",
        { moduleIds: newModuleIds },
        { withCredentials: true }
      );

      console.log("Subscription successful:", res.data);
      // Re-fetch all data to update the UI with the new subscription
      await fetchAllData();
    } catch (err) {
      console.error("Subscription failed:", err);
      // Display a more user-friendly error message
      setError(
        "Failed to subscribe to the module. Please ensure your user profile is complete."
      );
    } finally {
      setLoading(false);
    }
  };

  const handleViewDetails = (card) => {
    setSelectedCard(card);
  };

  // Conditional rendering for details view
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

  // Determine if a module is subscribed
  const isSubscribed = (moduleId) => subscribedModules.includes(moduleId);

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

      <div className="container mx-auto">
        {loading ? (
          <div className="flex items-center justify-center h-48">
            <div className="animate-spin rounded-full h-16 w-16 border-t-2 border-b-2 border-blue-500"></div>
          </div>
        ) : error ? (
          <div className="text-center text-red-500 p-4 bg-red-100 rounded-lg">
            {error}
          </div>
        ) : (
          <div className="space-y-8">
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
                  Welcome!
                </h2>
                <p className="text-gray-600 dark:text-gray-300 max-w-2xl mx-auto md:mx-0">
                  Select a module below to get started on your journey.
                </p>
                <div className="mt-6">
                  <button className="px-6 py-3 bg-blue-500 hover:bg-blue-600 text-white rounded-full font-semibold shadow-lg transition-all duration-300 transform hover:scale-105">
                    Explore
                  </button>
                </div>
              </div>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
              {modules.slice(0, 3).map((card, index) => {
                const isUserSubscribed = isSubscribed(card._id);
                const cardColor = isUserSubscribed
                  ? "bg-green-100 dark:bg-green-900"
                  : "bg-white dark:bg-gray-800";

                const buttonColor = isUserSubscribed
                  ? "bg-green-500 hover:bg-green-600"
                  : "bg-red-500 hover:bg-red-600";

                return (
                  <div
                    key={card._id || index}
                    className={`rounded-2xl shadow-md p-6 flex flex-col transition-all duration-300 hover:shadow-xl hover:scale-105 ${cardColor}`}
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
                      {isUserSubscribed ? (
                        <button
                          onClick={() => handleViewDetails(card)}
                          className={`w-full px-4 py-2 text-sm font-medium text-white rounded-full transition-all duration-300 ${buttonColor}`}
                        >
                          Try it
                        </button>
                      ) : (
                        <button
                          onClick={() => handleSubscribe(card._id)}
                          className={`w-full px-4 py-2 text-sm font-medium text-white rounded-full transition-all duration-300 ${buttonColor}`}
                        >
                          Subscribe Now
                        </button>
                      )}
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        )}
      </div>
    </div>
  );
};

export default Dashboard;
