const UserMemory = require("../../models/UserMemory");
const Memory = require("../../models/Memory");
const Character = require("../../models/Character");
const { getUserMemoriesByUserId, getUserMemoryById, acquireUserMemory, levelUpUserMemory } = require("../../services/userMemoryService");
const userMemoryResolver = {
    Query: {
        getUserMemories: async (_, { userId }) => {
            try {
                const userMemories = await getUserMemoriesByUserId(userId);
                return userMemories;
            } catch (error) {
                console.error("Error fetching user memories:", error);
                throw new Error("Failed to fetch user memories");
            }
        },
        getUserMemory: async (_, { id }) => {
            try {
                const userMemory = await UserMemory.findByPk(id);
                return userMemory;
            } catch (error) {
                console.error("Error fetching user memory:", error);
                throw new Error("Failed to fetch user memory");
            }
        },
    },
    Mutation: {
        acquireUserMemory: async (_, { user_id, memory_id }) => {
            try {
                const newUserMemory = await acquireUserMemory(user_id, memory_id);
                return newUserMemory;
            } catch (error) {
                console.error("Error acquiring user memory:", error);
                throw new Error("Failed to acquire user memory");
            }
        },
        levelUpUserMemory: async (_, { id, rank, level, ascension }) => {
            try {
                const levelUpMemory = await levelUpUserMemory(id, rank, level, ascension);
                return levelUpMemory;
            } catch (error) {
                console.error("Error leveling up user memory:", error);
                throw new Error("Failed to level up user memory");
            }
        }
    }
}

module.exports = userMemoryResolver;
