import { Router, Request, Response } from "express";
import { User } from "../models/user.model";
import { eventBus } from "../events/eventBus";

const router = Router();
let users: User[] = [];
let idCounter = 1;

// Criar usuários (individualmente na fila)
router.post("/", (req: Request, res: Response) => {
  const payload = req.body;

  if (!Array.isArray(payload) || payload.length === 0) {
    return res.status(400).json({ error: "Envie um array de usuários" });
  }

  const createdUsers: User[] = [];

  payload.forEach((userData: { name: string; email: string }) => {
    const { name, email } = userData;
    if (!name || !email) return; // ignora usuário inválido

    const newUser: User = { id: idCounter++, name, email };
    users.push(newUser);
    createdUsers.push(newUser);

    // 🔹 Emite o evento para cada usuário individualmente
    eventBus.emit("user.created", newUser);
  });

  return res.status(201).json({ created: createdUsers });
});

export default router;
