import { Router } from "express";
import { prisma } from "../db.js";
import { verifyPassword } from "../password.js";
import { signToken, requireAuth, type AuthedRequest } from "../auth.js";
import { rateLimitLogin } from "../security.js";

export const authRouter = Router();

authRouter.post("/login", rateLimitLogin, async (req, res) => {
  const email = String(req.body?.email ?? "")
    .trim()
    .toLowerCase();
  const password = String(req.body?.password ?? "");

  if (!email || !password) {
    res.status(400).json({ error: "Enter your email and password." });
    return;
  }

  const user = await prisma.adminUser.findUnique({ where: { email } });
  const valid = user ? await verifyPassword(password, user.passwordHash) : false;
  if (!user || !valid) {
    res.status(401).json({ error: "Invalid email or password." });
    return;
  }

  const token = await signToken({
    userId: user.id,
    role: user.role,
    name: user.name,
  });

  res.json({
    token,
    user: { id: user.id, name: user.name, email: user.email, role: user.role },
  });
});

authRouter.get("/me", requireAuth, async (req: AuthedRequest, res) => {
  const user = await prisma.adminUser.findUnique({
    where: { id: req.user!.userId },
    select: { id: true, name: true, email: true, role: true },
  });
  if (!user) {
    res.status(401).json({ error: "Unauthorized" });
    return;
  }
  res.json({ user });
});
