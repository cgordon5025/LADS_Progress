const UserMemory = require("../../models/UserMemory");
const Memory = require("../../models/Memory");
const Character = require("../../models/Character");

const userMemoryResolver = {
    Query: {
        getUserMemories: async (_, { userId }) => {
            try {
                const userMemories = await UserMemory.findAll({ where: { user_id: userId } });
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
                const newUserMemory = await UserMemory.create({
                    user_id,
                    memory_id,
                });
                return newUserMemory;
            } catch (error) {
                console.error("Error acquiring user memory:", error);
                throw new Error("Failed to acquire user memory");
            }
        },
        levelUpUserMemory: async (_, { id, rank, level, ascension }) => {
            try {
                const levelUpMemory = await UserMemory.findByPk(id);
                if (!levelUpMemory) {
                    throw new Error("User memory not found");
                }
                if (rank !== undefined) levelUpMemory.rank = rank;
                if (level !== undefined) levelUpMemory.level = level;
                if (ascension !== undefined) levelUpMemory.ascension = ascension;
                await levelUpMemory.save();
                return levelUpMemory;
            } catch (error) {
                console.error("Error leveling up user memory:", error);
                throw new Error("Failed to level up user memory");
            }
        }
    }
}

