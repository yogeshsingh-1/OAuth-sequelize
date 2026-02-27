import { Router } from "express";
import PostController from "../controllers/post.controller.js";
const router = Router({mergeParams:true});
router.post("/add", PostController.add);
router.put("/update/:id", PostController.updateById);
router.get("/get/:id", PostController.getById);
router.delete("/delete/:id", PostController.deleteById);

export default router;
