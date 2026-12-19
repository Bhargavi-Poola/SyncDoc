# SyncDoc – Week 1 Development Progress Report

**Project:** SyncDoc – Collaborative Document Engine with AST Conflict Resolution  
**Duration:** December 13–19, 2026  
**Developer:** Bhargavi Poola  
**Repository:** https://github.com/Bhargavi-Poola/SyncDoc

## 1. Project Overview

SyncDoc is a collaborative document editing application designed to organize content into individual blocks. It uses an Abstract Syntax Tree (AST) structure to represent document content and provides a foundation for real-time collaboration and conflict resolution.

## 2. Tasks Implemented

### Backend Development
- Initialized the Node.js and Express backend.
- Configured MongoDB Atlas connection using Mongoose.
- Created the Document model with nested AST block structure.
- Implemented recursive validation for document blocks.
- Added validation for block types, content and children.

### REST API Development
Implemented the following document operations:
- Create a document.
- Retrieve all documents.
- Retrieve a document by ID.
- Update an existing document.
- Delete a document.

### Frontend Development
- Developed the SyncDoc dashboard using React.
- Created a document editor interface.
- Added individual heading, paragraph and code blocks.
- Implemented block editing and deletion.
- Added document creation, saving and deletion functionality.
- Applied responsive CSS styling for different screen sizes.

### Frontend and Backend Integration
- Connected React frontend with Express REST APIs.
- Integrated document saving with MongoDB.
- Implemented document loading from the database.
- Tested document creation, update and deletion operations.

## 3. Technologies Used

- React.js
- Node.js
- Express.js
- MongoDB Atlas
- Mongoose
- JavaScript
- CSS
- Vite
- Git and GitHub

## 4. Testing Performed

- Verified MongoDB database connection.
- Tested document creation API.
- Tested document retrieval API.
- Tested document update API.
- Tested document deletion API.
- Verified invalid AST block type rejection.
- Verified nested invalid block validation.
- Tested frontend document saving.
- Tested individual block deletion.
- Tested complete document deletion.

## 5. Current Progress

The initial project setup, backend database integration, AST schema validation, REST APIs and basic React block editor have been implemented.

## 6. Upcoming Tasks

- Integrate Yjs for real-time document synchronization.
- Configure WebSocket communication.
- Implement multi-user collaboration.
- Develop block-level conflict resolution.
- Add user presence and cursor tracking.
- Implement AST-to-HTML/PDF transformation.
- Integrate DOMPurify for content security.

## 7. Conclusion

Week 1 established the foundation of SyncDoc with a working backend, MongoDB integration, document APIs and a React-based block editor. The next development phase will focus on real-time collaboration and synchronization.
