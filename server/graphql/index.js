const typeDefs = require("./schema");
const resolvers = require("./resolvers");
const createContext = require("./context");
// const graphqlConfig = {
//     typeDefs,
//     resolvers,
//     createContext
// };

// export default graphqlConfig;

module.exports = {
    typeDefs,
    resolvers,
    createContext
};