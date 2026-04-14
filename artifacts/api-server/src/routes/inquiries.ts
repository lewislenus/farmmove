import { Router, type IRouter } from "express";
import { insertInquirySchema } from "@workspace/db/schema";
import { z } from "zod";
import { isAdminAuthorized } from "../lib/adminAuth";
import { createInquiryInSupabase, listInquiriesFromSupabase } from "../lib/supabase";

const router: IRouter = Router();

router.get("/inquiries", async (req, res) => {
  if (!(await isAdminAuthorized(req))) {
    res.status(401).json({
      success: false,
      message: "Unauthorized",
    });
    return;
  }

  const limitParam = Number(req.query["limit"] ?? 100);
  const limit = Number.isFinite(limitParam) ? limitParam : 100;

  try {
    const inquiries = await listInquiriesFromSupabase(limit);
    res.status(200).json({ success: true, inquiries });
  } catch (error) {
    req.log.error(
      { err: error instanceof Error ? error : new Error(String(error)) },
      "Failed to list inquiries",
    );
    res.status(500).json({ success: false, message: "Internal server error" });
  }
});

router.post("/inquiries", async (req, res) => {
  try {
    const data = insertInquirySchema.parse(req.body);
    const inquiry = await createInquiryInSupabase(data);
    res.status(201).json({ success: true, inquiry });
  } catch (error) {
    if (error instanceof z.ZodError) {
      res.status(400).json({ success: false, errors: error.errors });
    } else {
      req.log.error({ err: error instanceof Error ? error : new Error(String(error)) }, "Failed to create inquiry");
      res.status(500).json({ success: false, message: "Internal server error" });
    }
  }
});

export default router;
