// import express from "express";
// import {
//   getModules,
//   addSelectedModule,
//   getUserSelectedModule,
// } from "../../controller/module/moduleController.js";
// import { authorization } from "../../middleware/authorization.js";
// import { useSearchCredit } from "../../controller/search/searchController.js";

// const moduleRoute = express.Router();

// moduleRoute.get("/getmodules", getModules);
// moduleRoute.post("/selectedmodule", addSelectedModule);
// moduleRoute.get("/getuserselectedmodule", getUserSelectedModule);
// moduleRoute.post("/search", authorization, useSearchCredit);

// export default moduleRoute;

import express from "express";
import {
  getModules,
  addSelectedModule,
  getUserSelectedModule,
} from "../../controller/module/moduleController.js";
import { authorization } from "../../middleware/authorization.js";
import { useSearchCredit } from "../../controller/search/searchController.js";

const moduleRoute = express.Router();

// Apply the 'authorization' middleware to the routes that require a logged-in user.
moduleRoute.get("/getmodules", authorization, getModules);
moduleRoute.post("/selectedmodule", authorization, addSelectedModule);
moduleRoute.get("/getuserselectedmodule", authorization, getUserSelectedModule);
moduleRoute.post("/search", authorization, useSearchCredit);

export default moduleRoute;
