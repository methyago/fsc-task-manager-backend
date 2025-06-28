const express = require("express");

const TaskController = require("../controllers/task.controller");
const TaskModel = require("../models/task.model");

const router = express.Router();

router.get("/", async (req, res) => {
    return new TaskController(req, res).getTasks();
});

router.post("/", async (req, res) => {
    try {
        const newTask = new TaskModel(req.body);
        await newTask.save();

        res.status(201).send(newTask);
    } catch (error) {
        res.status(500).send(error.message);
    }
});

router.delete("/:taskId", async (req, res) => {
    try {
        const deletedTask = await TaskModel.findByIdAndDelete(
            req.params.taskId
        );
        res.status(200).send(deletedTask);
    } catch (error) {
        res.status(500).send(error.message);
    }
});

router.get("/:taskId", async (req, res) => {
    try {
        const task = await TaskModel.findById(req.params.taskId);
        if (!task) {
            return res.status(404).send("Task not found!");
        }
        return res.status(200).send(task);
    } catch (error) {
        res.status(500).send(error.message);
    }
});

router.patch("/:taskId", async (req, res) => {
    try {
        const taskId = req.params.taskId;
        const taskToUpdate = await TaskModel.findById(taskId);
        const allowedUpdates = ["isCompleted"];

        const requestedUpdates = Object.keys(req.body);

        for (update of requestedUpdates) {
            if (allowedUpdates.includes(update)) {
                taskToUpdate[update] = req.body[update];
            }
        }

        await taskToUpdate.save();

        return res.status(200).send(taskToUpdate);
    } catch (error) {
        res.status(500).send(error.message);
    }
});

module.exports = router;
