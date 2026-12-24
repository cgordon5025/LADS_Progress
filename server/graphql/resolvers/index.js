const memoryResolver = require("./memoryResolver");
const userMemoryResolver = require("./userMemoryResolver");

module.exports = {
    Query: {
        ...memoryResolver.Query,
        ...userMemoryResolver.Query,
    },
    Mutation: {
        ...memoryResolver.Mutation,
        ...userMemoryResolver.Mutation,
    }
};