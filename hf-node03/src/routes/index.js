import { Router } from "express";
const router= Router()

import studentsRoutes from "./students.route.js"
import coursesRoutes from "./cours.route.js"
import enrollementsRoutes from "./enrollements.route.js"


router.use("/students", studentsRoutes)
router.use("/courses", coursesRoutes)
router.use("/enrolements", enrollementsRoutes)
export default router;