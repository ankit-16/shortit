import { Router, Request, response } from "express";
import Url from "../models/Url";

const router = Router();

router.get('/:shortCode', async (req: Request, res) => {
    try {
        console.log(req.params['shortCode']);
        const entry = await Url.findOneAndUpdate(
            { shortCode: req.params['shortCode'] as string },
            { $inc: { clicks: 1 } },
            { new: true }
        );
        if (!entry) {
            return res.status(404).send('<h1>404 — Short URL not found</h1>');
        }
        res.redirect(entry.originalUrl);
    } catch (err) {
        res.status(500).json({ error: 'Something went wrong' });
    }
});

export default router;