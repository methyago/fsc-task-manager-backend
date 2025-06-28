const express = require("express");

const TaskController = require("../controllers/task.controller");
const TaskModel = require("../models/task.model");

const router = express.Router();

router.get("/", async (req, res) => {
    return new TaskController(req, res).getTasks();
});

router.post("/", async (req, res) => {
    return new TaskController(req, res).postTask();
});

router.delete("/:taskId", async (req, res) => {
    return new TaskController(req, res).deleteTask();
});

router.get("/:taskId", async (req, res) => {
    return new TaskController(req, res).getTaskById();
});

router.patch("/:taskId", async (req, res) => {
    return new TaskController(req, res).updateTask();
});

module.exports = router;
