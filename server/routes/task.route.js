import express from "express";

import Tasks from "../models/Tasks.js";

const router = express.Router();

router.get("/", async (_req, res) => {
  const tasks = await Tasks.find().sort({ createdAt: -1 });
  res.json(tasks);
});

router.post("/", async (req, res) => {
  const tasks = await Tasks.create({ title: req.body.title });
  res.status(201).json(tasks);
});

router.patch("/:id", async (req, res) => {
  const task = await Tasks.findByIdAndUpdate(
    req.params.id,
    {
      done: req.body.done,
    },
    {
      new: true,
    },
  );
  res.json(task);
});

router.delete("/:id", async (req, res) => {
  await Tasks.findByIdAndDelete(req.params.id);
  res.json({ id: req.params.id });
});

export default router;
