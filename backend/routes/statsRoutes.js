import { Router } from "express";
import { getStats } from "../controllers/statsController.js";

const router = Router();

// Public - no auth needed, this just powers the stats strip on the
// homepage. Clients/years are edited via PUT /api/about; projects is
// derived automatically from the Projects collection.
router.get("/", getStats);

export default router;
