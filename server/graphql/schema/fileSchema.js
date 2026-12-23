const fileSchema = `
    type File {
        id: ID!
        name: String
        path: String
        url: String
        mimeType: String
        createdAt: String
        updatedAt: String
    }

    extend type Query {
        getFiles: [File!]!
        getFile(id: ID!): File
    }
`;

module.exports = fileSchema;