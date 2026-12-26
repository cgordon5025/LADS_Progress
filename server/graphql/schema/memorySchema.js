const memorySchema = `
    type Memory {
        id: ID!
        name: String!
        character_id: ID
        bannerType: String
        bannerName: String 
        stellactrum: String
        placement: String
        rarity: Int
        talent: String      
        thumbnail_id: ID
        video_id: ID
        thumbnail: File
        video: File
        createdAt: String
        updatedAt: String
    }

    extend type Query {
        getMemories: [Memory!]!
        getMemoryById(id: ID!): Memory
    }
`;

module.exports = memorySchema;