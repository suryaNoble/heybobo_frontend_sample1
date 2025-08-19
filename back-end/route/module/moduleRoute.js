import express from "express";
import { getModules, addSelectedModule, getUserSelectedModule } from "../../controller/module/moduleController.js";
import { authorization } from "../../middleware/authorization.js";
import { useSearchCredit } from "../../controller/search/searchController.js";

const moduleRoute = express.Router()

moduleRoute.get('/getmodules',authorization, getModules);
moduleRoute.post('/selectedmodule',authorization, addSelectedModule )
moduleRoute.get('/getuserselectedmodule', authorization, getUserSelectedModule)
moduleRoute.post('/search', authorization, useSearchCredit)

export default moduleRoute
