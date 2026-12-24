const { Memory } = require("../models");
const getMemories = async () => {
    return Memory.findAll();
}

const getMemoryById = async (id) => {
    return await Memory.findByPk(id);
}

module.exports = {
    getMemories,
    getMemoryById
}
