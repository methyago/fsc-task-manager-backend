const TaskModel = require("../models/task.model");
const {
    notFoundError,
    internalServerError,
} = require("../errors/mongodb.errors");
const { notAllowedFieldsToUpdate } = require("../errors/general.errors");
const mongoose = require("mongoose");

class TaskController {
    constructor(req, res) {
        this.req = req;
        this.res = res;
    }

    async getTasks() {
        try {
            const tasks = await TaskModel.find({});
            this.res.status(200).send(tasks);
        } catch (error) {
            return internalServerError(this.res, error);
        }
    }

    async postTask() {
        try {
            const newTask = new TaskModel(this.req.body);
            await newTask.save();

            this.res.status(201).send(newTask);
        } catch (error) {
            return internalServerError(this.res, error);
        }
    }

    async deleteTask() {
        try {
            const deletedTask = await TaskModel.findByIdAndDelete(
                this.req.params.taskId
            );
            this.res.status(200).send(deletedTask);
        } catch (error) {
            return internalServerError(this.res, error);
        }
    }

    async getTaskById() {
        try {
            const task = await TaskModel.findById(this.req.params.taskId);
            if (!task) {
                return notFoundError(this.res, "Task not found!");
            }
            return this.res.status(200).send(task);
        } catch (error) {
            return internalServerError(this.res, error);
        }
    }

    async updateTask() {
        try {
            const taskId = this.req.params.taskId;
            const taskToUpdate = await TaskModel.findById(taskId);
            if (!taskToUpdate) {
                return notFoundError(this.res, "Task not found!");
            }

            const allowedUpdates = ["isCompleted"];

            const requestedUpdates = Object.keys(this.req.body);

            for (const update of requestedUpdates) {
                if (allowedUpdates.includes(update)) {
                    taskToUpdate[update] = this.req.body[update];
                } else {
                    return notAllowedFieldsToUpdate(this.res);
                }
            }

            await taskToUpdate.save();

            return this.res.status(200).send(taskToUpdate);
        } catch (error) {
            return internalServerError(this.res, error);
        }
    }
}

module.exports = TaskController;
