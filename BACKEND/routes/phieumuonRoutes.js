import express from "express";
import {
  getAllPhieuMuon,
  createPhieuMuon,
  updatePhieuMuon,
  deletePhieuMuon,
} from "../controllers/phieumuonController.js";

const router = express.Router();

router.get("/", getAllPhieuMuon);
router.post("/", createPhieuMuon);
router.put("/:id", updatePhieuMuon);
router.delete("/:id", deletePhieuMuon);

export default router;
