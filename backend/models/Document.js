const mongoose = require("mongoose");

const allowedTypes = [
    "document",
    "heading",
    "paragraph",
    "code",
    "list"
];

// Recursive function to validate AST blocks
const validateBlocks = (blocks, path = "blocks") => {

    if (!Array.isArray(blocks)) {
        throw new Error(`${path} must be an array`);
    }

    blocks.forEach((block, index) => {

        const currentPath = `${path}.${index}`;

        if (!block || typeof block !== "object") {
            throw new Error(`Invalid block at ${currentPath}`);
        }

        if (!allowedTypes.includes(block.type)) {
            throw new Error(`Invalid block type at ${currentPath}`);
        }

        if (
            block.content !== undefined &&
            typeof block.content !== "string"
        ) {
            throw new Error(`Block content must be text at ${currentPath}`);
        }

        if (
            block.children !== undefined &&
            !Array.isArray(block.children)
        ) {
            throw new Error(`Children must be an array at ${currentPath}`);
        }

        if (
            block.children &&
            block.children.length > 0
        ) {
            validateBlocks(block.children, `${currentPath}.children`);
        }
    });
};

// AST Block Schema
const blockSchema = new mongoose.Schema({
    type: {
        type: String,
        enum: allowedTypes,
        required: true
    },

    content: {
        type: String,
        default: ""
    },

    level: {
        type: Number,
        default: 0
    },

    order: {
        type: Number,
        default: 0
    },

    children: {
        type: [mongoose.Schema.Types.Mixed],
        default: []
    }

}, { _id: true });

// Document Schema
const documentSchema = new mongoose.Schema({

    title: {
        type: String,
        required: true,
        trim: true
    },

    owner: {
        type: String,
        required: true
    },

    blocks: {
        type: [blockSchema],
        default: []
    },

    collaborators: {
        type: [String],
        default: []
    }

}, { timestamps: true });

// Validate nested AST blocks before saving
documentSchema.pre("validate", function () {
    validateBlocks(this.blocks);
});

const Document = mongoose.model("Document", documentSchema);

module.exports = Document;