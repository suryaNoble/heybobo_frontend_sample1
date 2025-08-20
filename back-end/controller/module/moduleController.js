import moduleModel from "../../model/module/moduleModel.js";
import moduleSubscriptionModel from "../../model/module/moduleSubscriptionModel.js";
import userDetailsModels from "../../model/user/userDetailsModels.js";
import mongoose from "mongoose";

export const getModules = async (req, res) => {
  // console.log('tygdfdgfdgf');
  try {
    // console.log('Fetching modules...');

    const userId = req.user;
    console.log(userId);
    console.log("here in moduleController.js");

    // Find user's details (you already store this in another collection)
    const userDetails = await userDetailsModels.findOne({ userId });

    if (!userDetails) {
      return res.status(404).json({
        status: "failure",
        message: "User details not found. Please register first.",
      });
    }

    const modules = await moduleModel.find();
    console.log("Modules:", modules);

    return res.status(200).json({
      status: "success",
      data: modules,
    });
  } catch (error) {
    console.error("Error fetching modules:", error);

    return res.status(500).json({
      status: "error",
      message: "Something went wrong while fetching modules",
    });
  }
};

export const addSelectedModule = async (req, res) => {
  try {
    const userDetailsId = req.user._id;
    const { moduleIds } = req.body;

    // 1. Validate user
    const userDetailsExist = await userDetailsModels.findOne({
      userId: userDetailsId,
    });
    // console.log(userDetailsExist);

    if (!userDetailsExist) {
      return res.status(400).json({
        status: "failure",
        message: "User is not registered. Please complete registration.",
      });
    }

    // 2. Validate module IDs
    if (!Array.isArray(moduleIds) || moduleIds.length === 0) {
      return res.status(400).json({
        status: "failure",
        message: "No modules selected.",
      });
    }

    const validModules = await moduleModel.find({ _id: { $in: moduleIds } });
    if (validModules.length !== moduleIds.length) {
      return res.status(400).json({
        status: "failure",
        message: "Some selected modules do not exist.",
      });
    }

    // 3. Fetch existing subscriptions of the user
    const existingSubs = await moduleSubscriptionModel.find({
      userDetailsId: userDetailsExist._id,
      moduleId: { $in: moduleIds },
    });

    const alreadySubscribedIds = new Set(
      existingSubs.map((sub) => sub.moduleId.toString())
    );

    // 4. Filter out moduleIds that are already subscribed
    const newModuleIds = moduleIds.filter(
      (id) => !alreadySubscribedIds.has(id.toString())
    );

    // 5. Create subscriptions for new modules
    const subscriptions = await moduleSubscriptionModel.insertMany(
      newModuleIds.map((moduleId) => ({
        userDetailsId: userDetailsExist._id,
        userId: userDetailsExist.userId,
        moduleId,
        subscriptionPlan: "free",
        creditsRemaining: 3,
        dailyUsage: {
          date: new Date(),
          searchesUsed: 0,
        },
      }))
    );

    return res.status(201).json({
      status: "success",
      message: `${subscriptions.length} module(s) subscribed successfully.`,
      alreadySubscribed: moduleIds.length - subscriptions.length,
      data: subscriptions,
    });
  } catch (error) {
    console.error("Error in addSelectedModule:", error);
    return res.status(500).json({
      status: "failure",
      message: "Something went wrong while subscribing to modules.",
    });
  }
};

export const getUserSelectedModule = async (req, res) => {
  try {
    const userId = req.user;
    // console.log(userId);

    // Find user's details (you already store this in another collection)
    const userDetails = await userDetailsModels.findOne({ userId });

    if (!userDetails) {
      return res.status(404).json({
        status: "failure",
        message: "User details not found. Please register first.",
      });
    }

    // Fetch all subscriptions for this user
    const subscriptions = await moduleSubscriptionModel
      .find({ userDetailsId: userDetails._id })
      .populate("moduleId") // auto joins with moduleModel (based on ObjectId ref)
      .lean();

    return res.status(200).json({
      status: "success",
      message: `${subscriptions.length} module(s) found.`,
      data: subscriptions,
    });
  } catch (error) {
    console.error("Error fetching subscribed modules:", error);
    return res.status(500).json({
      status: "failure",
      message: "Failed to fetch subscribed modules.",
    });
  }
};
