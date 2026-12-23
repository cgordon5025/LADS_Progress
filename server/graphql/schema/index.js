const baseSchema = require("./baseSchema.js");
const memorySchema = require("./memorySchema.js");
const characterSchema = require("./characterSchema.js");
const userMemorySchema = require("./userMemorySchema.js");
const fileSchema = require("./fileSchema.js");
const { mergeTypeDefs } = require("@graphql-tools/merge");

const typeDefs = mergeTypeDefs([baseSchema, fileSchema, memorySchema, characterSchema, userMemorySchema]);
module.exports = typeDefs;