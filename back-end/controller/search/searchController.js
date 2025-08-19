import moduleSubscriptionModel from "../../model/module/moduleSubscriptionModel.js";
import userDetailsModels from "../../model/user/userDetailsModels.js";

import axios from "axios";

// export const useSearchCredit = async (req, res) => {
//   try {
//     const userId = req.user._id;
//     const { moduleId, query } = req.body;

//     const userDetails = await userDetailsModels.findOne({ userId });
//     if (!userDetails) {
//       return res.status(404).json({ message: "User not registered." });
//     }

//     const subscription = await moduleSubscriptionModel.findOne({
//       userId: userDetails.userId,
//       moduleId,
//     });

//     if (!subscription) {
//       return res.status(403).json({ message: "You are not subscribed to this module." });
//     }

//     // --- DAILY RESET CHECK ---
//     const today = new Date();
//     const lastUsedDate = new Date(subscription.dailyUsage.date);

//     const isSameDay =
//       today.getFullYear() === lastUsedDate.getFullYear() &&
//       today.getMonth() === lastUsedDate.getMonth() &&
//       today.getDate() === lastUsedDate.getDate();

//     if (!isSameDay) {
//       subscription.dailyUsage.searchesUsed = 0;
//       subscription.dailyUsage.date = today;
//     }

//     const dailyLimit = 3;

//     if (subscription.dailyUsage.searchesUsed >= dailyLimit) {
//       return res.status(429).json({
//         message: "Daily search limit reached for this module.",
//       });
//     }

//     // ✅ Increment search count
//     subscription.dailyUsage.searchesUsed += 1;
//     await subscription.save();

//     // 🔁 Call FastAPI search service
//     // const fastApiRes = await axios.post("http://localhost:8000/search", {
//     //   query,
//     //   moduleId,
//     // });

//     return res.status(200).json({
//       status: "success",
//       message: "Search executed successfully.",
//       searchesUsed: subscription.dailyUsage.searchesUsed,
//       remaining: dailyLimit - subscription.dailyUsage.searchesUsed,
//     //   results: fastApiRes.data.results, // Ensure FastAPI returns `{ results: [...] }`
//     });
//   } catch (error) {
//     console.error("Search credit error:", error);
//     return res.status(500).json({ message: "Internal server error" });
//   }
// };


export const useSearchCredit = async (req, res) => {
  try {
    const userId = req.user._id;
    const { moduleId, query } = req.body;

    const userDetails = await userDetailsModels.findOne({ userId });
    if (!userDetails) {
      return res.status(404).json({ message: "User not registered." });
    }

    const subscription = await moduleSubscriptionModel.findOne({
      userId: userDetails.userId,
      moduleId,
    });

    if (!subscription) {
      return res.status(403).json({ message: "You are not subscribed to this module." });
    }

    // DAILY RESET CHECK
    const today = new Date();
    const lastUsedDate = new Date(subscription.dailyUsage.date);

    const isSameDay =
      today.getFullYear() === lastUsedDate.getFullYear() &&
      today.getMonth() === lastUsedDate.getMonth() &&
      today.getDate() === lastUsedDate.getDate();

    if (!isSameDay) {
      // Reset daily usage
      subscription.dailyUsage.searchesUsed = 0;
      subscription.dailyUsage.date = today;
    }

    const dailyLimit = 3; 

    // Check daily limit
    if (subscription.dailyUsage.searchesUsed >= dailyLimit) {
      return res.status(429).json({
        message: "Daily search limit reached for this module.",
      });
    }

    // Check credits remaining
    if (subscription.creditsRemaining <= 0) {
      return res.status(403).json({
        message: "No credits remaining. Please upgrade your plan or wait.",
      });
    }

    subscription.dailyUsage.searchesUsed += 1;
    subscription.creditsRemaining -= 1;
    await subscription.save();

    // 🔁 Send query to FastAPI
    // const fastApiRes = await axios.post("http://localhost:8000/search", {
    //   query,
    //   moduleId,
    // });

    return res.status(200).json({
      status: "success",
      message: "Search executed successfully.",
    //   result: fastApiRes.data.results, // Adjust based on FastAPI response structure
      usage: {
        searchesUsed: subscription.dailyUsage.searchesUsed,
        remainingToday: dailyLimit - subscription.dailyUsage.searchesUsed,
        creditsRemaining: subscription.creditsRemaining,
      },
    });

  } catch (error) {
    console.error("Search credit error:", error);
    return res.status(500).json({ message: "Internal server error" });
  }
};
