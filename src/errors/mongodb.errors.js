const mongoose = require("mongoose");

const notFoundError = (res, message) => {
    return res.status(404).send(message);
};

const objectIdCastError = (res) => {
    return res
        .status(400)
        .send("Ocorreu um erro ao recuperar este dados no banco de dados.");
};

const internalServerError = (res, error) => {
    if (error instanceof mongoose.Error.CastError) {
        return objectIdCastError(res);
    }
    return res.status(500).send(error.message);
};

module.exports = {
    notFoundError,
    internalServerError,
};
