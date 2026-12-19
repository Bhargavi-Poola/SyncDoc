const express = require("express");
const router = express.Router();

const Document = require("../models/Document");

// Create a new document
router.post("/", async (req, res) => {
    try {
        const { title, owner, blocks } = req.body;

        const newDocument = new Document({
            title,
            owner,
            blocks: blocks || []
        });

        const savedDocument = await newDocument.save();

        res.status(201).json({
            success: true,
            message: "Document created successfully",
            document: savedDocument
        });

    } catch (error) {
        res.status(400).json({
            success: false,
            message: error.message
        });
    }
});

// Get all documents
router.get("/", async (req, res) => {
    try {
        const documents = await Document.find().sort({
            updatedAt: -1
        });

        res.status(200).json({
            success: true,
            documents
        });

    } catch (error) {
        res.status(500).json({
            success: false,
            message: error.message
        });
    }
});

// Get document by ID
router.get("/:id", async (req, res) => {
    try {
        const document = await Document.findById(req.params.id);

        if (!document) {
            return res.status(404).json({
                success: false,
                message: "Document not found"
            });
        }

        res.status(200).json({
            success: true,
            document
        });

    } catch (error) {
        res.status(400).json({
            success: false,
            message: error.message
        });
    }
});

// Update document
router.put("/:id", async (req, res) => {
    try {
        const updatedDocument = await Document.findByIdAndUpdate(
            req.params.id,
            req.body,
            {
                new: true,
                runValidators: true
            }
        );

        if (!updatedDocument) {
            return res.status(404).json({
                success: false,
                message: "Document not found"
            });
        }

        res.status(200).json({
            success: true,
            message: "Document updated successfully",
            document: updatedDocument
        });

    } catch (error) {
        res.status(400).json({
            success: false,
            message: error.message
        });
    }
});

// Delete document
router.delete("/:id", async (req, res) => {
    try {
        const deletedDocument = await Document.findByIdAndDelete(
            req.params.id
        );

        if (!deletedDocument) {
            return res.status(404).json({
                success: false,
                message: "Document not found"
            });
        }

        res.status(200).json({
            success: true,
            message: "Document deleted successfully"
        });

    } catch (error) {
        res.status(400).json({
            success: false,
            message: error.message
        });
    }
});

module.exports = router;