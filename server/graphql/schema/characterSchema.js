const characterSchema = `
    type Character {
        id: ID!
        name: String!
        height: String
        sign: String
        birthDay: Int
        birthMonth: Int
        job: String
        evol: String
        age: Int
        createdAt: String
        updatedAt: String
    }

    extend type Query {
        getCharacters: [Character!]!
        getCharacter(id: ID!): Character
    }
`;

module.exports = characterSchema;


