import { Router, Request, Response } from "express";
import { prisma } from "../index.js";
import { authMiddleware, AuthRequest } from "../index.js";

const router = Router();

// Get all creatives with filters
router.get("/", async (req: Request, res: Response) => {
  try {
    const { location, service, minRate, maxRate, search } = req.query;

    const where: any = {};

    if (location) {
      where.location = { contains: location as string, mode: "insensitive" };
    }

    if (service) {
      where.services = { has: service as string };
    }

    if (minRate || maxRate) {
      where.hourlyRate = {};
      if (minRate) where.hourlyRate.gte = parseFloat(minRate as string);
      if (maxRate) where.hourlyRate.lte = parseFloat(maxRate as string);
    }

    if (search) {
      where.user = {
        name: { contains: search as string, mode: "insensitive" },
      };
    }

    const creatives = await prisma.creativeProfile.findMany({
      where,
      include: {
        user: {
          select: { id: true, name: true, email: true },
        },
      },
      take: 50,
    });

    res.json(creatives);
  } catch (error) {
    console.error(error);
    res.status(500).json({ error: "Failed to fetch creatives" });
  }
});

// Get creative by ID
router.get("/:id", async (req: Request, res: Response) => {
  try {
    const { id } = req.params;

    const creative = await prisma.creativeProfile.findUnique({
      where: { userId: id },
      include: {
        user: {
          select: { id: true, name: true, email: true },
        },
        reviews: true,
      },
    });

    if (!creative) {
      return res.status(404).json({ error: "Creative not found" });
    }

    res.json(creative);
  } catch (error) {
    console.error(error);
    res.status(500).json({ error: "Failed to fetch creative" });
  }
});

// Update creative profile
router.put("/:id", authMiddleware, async (req: AuthRequest, res: Response) => {
  try {
    const { id } = req.params;

    // Check authorization
    if (req.userId !== id) {
      return res.status(403).json({ error: "Unauthorized" });
    }

    const { bio, location, hourlyRate, services, profileImage } = req.body;

    const updated = await prisma.creativeProfile.update({
      where: { userId: id },
      data: {
        bio,
        location,
        hourlyRate,
        services,
        profileImage,
      },
    });

    res.json(updated);
  } catch (error) {
    console.error(error);
    res.status(500).json({ error: "Failed to update profile" });
  }
});

// Get creatives near location (simple distance-based)
router.get("/near/:location", async (req: Request, res: Response) => {
  try {
    const { location } = req.params;

    const creatives = await prisma.creativeProfile.findMany({
      where: {
        location: { contains: location, mode: "insensitive" },
      },
      include: {
        user: {
          select: { id: true, name: true, email: true },
        },
      },
      take: 20,
    });

    res.json(creatives);
  } catch (error) {
    console.error(error);
    res.status(500).json({ error: "Failed to fetch creatives" });
  }
});

export default router;
