const notAllowedFieldsToUpdate = (res) => {
    res.status(400).send("Um ou mais campos informados não são editaveis.");
};

module.exports = {
    notAllowedFieldsToUpdate,
};
