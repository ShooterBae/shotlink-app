import { Router, Request, Response } from "express";
import { prisma } from "../index.js";
import { authMiddleware, AuthRequest } from "../index.js";

const router = Router();

// Create booking request
router.post("/", authMiddleware, async (req: AuthRequest, res: Response) => {
  try {
    const { creativeId, serviceType, location, date, duration, notes } = req.body;

    // Get creative's hourly rate
    const creative = await prisma.creativeProfile.findUnique({
      where: { userId: creativeId },
    });

    if (!creative) {
      return res.status(404).json({ error: "Creative not found" });
    }

    const totalPrice = creative.hourlyRate * duration;

    const booking = await prisma.booking.create({
      data: {
        clientId: req.userId!,
        creativeId,
        serviceType,
        location,
        date: new Date(date),
        duration,
        rate: creative.hourlyRate,
        totalPrice,
        notes,
      },
    });

    res.json(booking);
  } catch (error) {
    console.error(error);
    res.status(500).json({ error: "Failed to create booking" });
  }
});

// Get user's bookings
router.get("/user/:userId", authMiddleware, async (req: AuthRequest, res: Response) => {
  try {
    const { userId } = req.params;

    // Check authorization
    if (req.userId !== userId) {
      return res.status(403).json({ error: "Unauthorized" });
    }

    const bookings = await prisma.booking.findMany({
      where: {
        OR: [{ clientId: userId }, { creativeId: userId }],
      },
      include: {
        client: { select: { id: true, name: true, email: true } },
        creative: { select: { id: true, name: true, email: true } },
      },
    });

    res.json(bookings);
  } catch (error) {
    console.error(error);
    res.status(500).json({ error: "Failed to fetch bookings" });
  }
});

// Get booking by ID
router.get("/:id", authMiddleware, async (req: AuthRequest, res: Response) => {
  try {
    const { id } = req.params;

    const booking = await prisma.booking.findUnique({
      where: { id },
      include: {
        client: { select: { id: true, name: true, email: true } },
        creative: { select: { id: true, name: true, email: true } },
        messages: true,
      },
    });

    if (!booking) {
      return res.status(404).json({ error: "Booking not found" });
    }

    // Check authorization
    if (req.userId !== booking.clientId && req.userId !== booking.creativeId) {
      return res.status(403).json({ error: "Unauthorized" });
    }

    res.json(booking);
  } catch (error) {
    console.error(error);
    res.status(500).json({ error: "Failed to fetch booking" });
  }
});

// Update booking status
router.patch("/:id", authMiddleware, async (req: AuthRequest, res: Response) => {
  try {
    const { id } = req.params;
    const { status } = req.body;

    const booking = await prisma.booking.findUnique({ where: { id } });

    if (!booking) {
      return res.status(404).json({ error: "Booking not found" });
    }

    // Only creative can confirm/decline
    if (req.userId !== booking.creativeId) {
      return res.status(403).json({ error: "Unauthorized" });
    }

    const updated = await prisma.booking.update({
      where: { id },
      data: { status },
    });

    res.json(updated);
  } catch (error) {
    console.error(error);
    res.status(500).json({ error: "Failed to update booking" });
  }
});

// Cancel booking
router.delete("/:id", authMiddleware, async (req: AuthRequest, res: Response) => {
  try {
    const { id } = req.params;

    const booking = await prisma.booking.findUnique({ where: { id } });

    if (!booking) {
      return res.status(404).json({ error: "Booking not found" });
    }

    // Check authorization
    if (req.userId !== booking.clientId && req.userId !== booking.creativeId) {
      return res.status(403).json({ error: "Unauthorized" });
    }

    await prisma.booking.update({
      where: { id },
      data: { status: "cancelled" },
    });

    res.json({ message: "Booking cancelled" });
  } catch (error) {
    console.error(error);
    res.status(500).json({ error: "Failed to cancel booking" });
  }
});

export default router;
