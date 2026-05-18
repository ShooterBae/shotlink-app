import { Router, Request, Response } from "express";
import { prisma } from "../index.js";
import { authMiddleware, AuthRequest } from "../index.js";

const router = Router();

// Send message
router.post("/", authMiddleware, async (req: AuthRequest, res: Response) => {
  try {
    const { bookingId, receiverId, content } = req.body;

    const message = await prisma.message.create({
      data: {
        bookingId,
        senderId: req.userId!,
        receiverId,
        content,
      },
    });

    res.json(message);
  } catch (error) {
    console.error(error);
    res.status(500).json({ error: "Failed to send message" });
  }
});

// Get messages for booking
router.get("/booking/:bookingId", authMiddleware, async (req: AuthRequest, res: Response) => {
  try {
    const { bookingId } = req.params;

    // Check authorization
    const booking = await prisma.booking.findUnique({ where: { id: bookingId } });
    if (!booking || (req.userId !== booking.clientId && req.userId !== booking.creativeId)) {
      return res.status(403).json({ error: "Unauthorized" });
    }

    const messages = await prisma.message.findMany({
      where: { bookingId },
      include: {
        sender: { select: { id: true, name: true } },
      },
      orderBy: { createdAt: "asc" },
    });

    res.json(messages);
  } catch (error) {
    console.error(error);
    res.status(500).json({ error: "Failed to fetch messages" });
  }
});

export default router;
