import { Router, Request, Response } from "express";
import { z } from 'zod';
import { nanoid } from "nanoid";
import Url from "../models/Url";

const router = Router();

const BodySchema = z.object({
    url: z.string().url({message : 'Invalid URL'}),
})

router.post('/', async (req: Request, res: Response) => {
    const result = BodySchema.safeParse(req.body);
    if (!result.success) {
        return res.status(400).json({ 
            error: result.error.issues[0]?.message
        });
    }

    try {
        const shortCode = nanoid(7);
        const entry = await Url.create({ originalUrl: result.data.url, shortCode });
        res.json({ shortUrl: `${req.protocol}://${req.get('host')}/${entry.shortCode}` });
    } catch (err) {
        res.status(500).json({ error: 'Something went wrong' });
    }
});

export default router;