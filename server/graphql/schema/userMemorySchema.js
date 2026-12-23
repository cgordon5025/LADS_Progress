const userMemorySchema = `
    type userMemory {
        id: ID!
        user_id : ID
        memory_id : ID!
        acquired: Boolean
        rank: Int
        level: Int
        ascension: Int
        createdAt: String
        updatedAt: String
    }

    extend type Query {
        getUserMemories(userId: ID!): [userMemory!]!
        getUserMemory(id: ID!): userMemory
    }
        extend type Mutation {
        acquireUserMemory(
            user_id: ID!
            memory_id: ID!): userMemory!
        levelUpUserMemory(
        id: ID!, rank:Int, level:Int, ascension:Int): userMemory!
      
}
`;

module.exports = userMemorySchema;