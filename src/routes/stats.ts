import { Router, Request, Response } from "express";
import Url from "../models/Url";
import { de } from "zod/v4/locales";

const router = Router();

router.get('/:shortCode', async (req, res) => {
  try {
    const entry = await Url.findOne({ shortCode: req.params['shortCode'] as string });
    if (!entry) return res.status(404).json({ error: 'Not found' });
    res.json({
      originalUrl: entry.originalUrl,
      shortCode:   entry.shortCode,
      clicks:      entry.clicks,
      createdAt:   entry.createdAt,
    });
  } catch (err) {
    res.status(500).json({ error: 'Something went wrong' });
  }
});

export default router;