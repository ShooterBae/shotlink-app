import { Router, Request, Response } from "express";
import Stripe from "stripe";
import { prisma } from "../index.js";
import { authMiddleware, AuthRequest } from "../index.js";

const router = Router();
const stripe = new Stripe(process.env.STRIPE_SECRET_KEY || "", {
  apiVersion: "2024-04-10",
});

// Create payment intent
router.post("/create-intent", authMiddleware, async (req: AuthRequest, res: Response) => {
  try {
    const { bookingId } = req.body;

    const booking = await prisma.booking.findUnique({ where: { id: bookingId } });

    if (!booking) {
      return res.status(404).json({ error: "Booking not found" });
    }

    if (req.userId !== booking.clientId) {
      return res.status(403).json({ error: "Unauthorized" });
    }

    const paymentIntent = await stripe.paymentIntents.create({
      amount: Math.round(booking.totalPrice * 100), // Convert to cents
      currency: "usd",
      metadata: {
        bookingId,
      },
    });

    res.json({ clientSecret: paymentIntent.client_secret });
  } catch (error) {
    console.error(error);
    res.status(500).json({ error: "Failed to create payment intent" });
  }
});

// Confirm payment
router.post("/confirm", authMiddleware, async (req: AuthRequest, res: Response) => {
  try {
    const { bookingId, paymentIntentId } = req.body;

    const booking = await prisma.booking.findUnique({ where: { id: bookingId } });

    if (!booking) {
      return res.status(404).json({ error: "Booking not found" });
    }

    if (req.userId !== booking.clientId) {
      return res.status(403).json({ error: "Unauthorized" });
    }

    // Update booking with payment info
    const updated = await prisma.booking.update({
      where: { id: bookingId },
      data: {
        paymentStatus: "paid",
        stripePaymentId: paymentIntentId,
        status: "confirmed",
      },
    });

    res.json(updated);
  } catch (error) {
    console.error(error);
    res.status(500).json({ error: "Failed to confirm payment" });
  }
});

export default router;
