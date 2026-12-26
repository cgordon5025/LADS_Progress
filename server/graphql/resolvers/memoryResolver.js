const Memory = require("../../models/Memory");
const { getMemories, getMemoryById } = require("../../services/memoryService");
const memoryResolver = {
    Query: {
        getMemories: async () => {
            try {
                console.log("probing");
                const memories = await getMemories();
                console.log("total memories`: ", memories.length);
                return memories;
            }
            catch (error) {
                throw new Error("Failed to fetch memories");
            }
        },
        getMemoryById: async (_, { id }) => {
            try {
                const memory = await getMemoryById(id);
                return memory;
            }
            catch (error) {
                throw new Error("Failed to fetch memory");
            }
        },
    }
}

module.exports = memoryResolver;