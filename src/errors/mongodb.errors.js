const notFoundError = (res, message) => {
    return res.status(404).send(message);
};

const internalServerError = (res, error) => {
    return res.status(500).send(error.message);
};

module.exports = {
    notFoundError,
    internalServerError,
};
