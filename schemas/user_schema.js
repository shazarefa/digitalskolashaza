const getSchema = {
    type: "object",
    properties: {
        id: { type: "number" },
        name: { type: "string" },
        email: { type: "string" }
    },
    required: ["id", "name", "email"]
};

const postSchema = {
    type: "object",
    properties: {
        id: { type: "number" },
        title: { type: "string" },
        body: { type: "string" }
    },
    required: ["id", "title"]
};

module.exports = { getSchema, postSchema };