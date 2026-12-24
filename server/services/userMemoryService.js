const { UserMemory } = require("../models/UserMemory.js");
const { Memory } = require("../models/Memory.js");

const getUserMemoriesByUserId = async (userId) => {
    return await UserMemory.findAll({ where: { user_id: userId } }, { include: [{ model: Memory }] });
}

const getUserMemoryById = async (id) => {
    return await UserMemory.findByPk(id, { include: [{ model: Memory }] });
}

const acquireUserMemory = async (userId, memoryId) => {
    return await UserMemory.update({ acquired: true }, { where: { user_id: userId, memory_id: memoryId } });
}

const levelUpUserMemory = async (id, rank, level, ascension) => {
    const levelUpMemory = await UserMemory.findByPk(id);
    if (!levelUpMemory) {
        throw new Error("UserMemory not found");
    }
    if (rank !== undefined) levelUpMemory.rank = rank;
    if (level !== undefined) levelUpMemory.level = level;
    if (ascension !== undefined) levelUpMemory.ascension = ascension;
    await levelUpMemory.save();
    return levelUpMemory;
}

module.exports = {
    getUserMemoriesByUserId,
    getUserMemoryById,
    acquireUserMemory,
    levelUpUserMemory
}