import { useEffect, useState } from "react";
import "./App.css";
import useCollaboration from "./hooks/useCollaboration";
import {
  getDocuments,
  getDocument,
  createDocument,
  updateDocument,
  deleteDocument
} from "./services/documentApi";

function App() {
  const [title, setTitle] = useState("Untitled Document");
  const [blocks, setBlocks] = useState([]);
  const [documents, setDocuments] = useState([]);
  const [documentId, setDocumentId] = useState(null);
  const [saveStatus, setSaveStatus] = useState("Not saved");
  const [loading, setLoading] = useState(false);

  const {
    connected,
    synced,
    sharedBlocks,
    userCount,
    updateSharedBlock,
    addSharedBlock,
    deleteSharedBlock
  } = useCollaboration(documentId, blocks);

  // Load all documents
  const loadDocuments = async () => {
    try {
      const result = await getDocuments();
      setDocuments(result.documents || []);
    } catch (error) {
      console.error("Document list error:", error);
    }
  };

  useEffect(() => {
    loadDocuments();
  }, []);

  // Load selected document
  const openDocument = async (id) => {
    try {
      setLoading(true);
      setSaveStatus("Loading...");

      const result = await getDocument(id);
      const doc = result.document;

      setDocumentId(doc._id);
      setTitle(doc.title);

      setBlocks(
        (doc.blocks || []).map((block, index) => ({
          id: block._id || `${doc._id}-${index}`,
          type: block.type,
          content: block.content || ""
        }))
      );

      setSaveStatus("Loaded from database");
    } catch (error) {
      console.error("Open document error:", error);
      setSaveStatus("Unable to open document");
    } finally {
      setLoading(false);
    }
  };

  // Sync Yjs blocks
  useEffect(() => {
    if (synced) {
      setBlocks(sharedBlocks);
    }
  }, [synced, sharedBlocks]);

  // Create new document
  const handleNewDocument = () => {
    setDocumentId(null);
    setTitle("Untitled Document");
    setBlocks([]);
    setSaveStatus("New document");
  };

  // Update block
  const updateBlock = (id, value) => {
    if (synced) {
      updateSharedBlock(id, value);
    } else {
      setBlocks((prev) =>
        prev.map((block) =>
          block.id === id ? { ...block, content: value } : block
        )
      );
    }

    setSaveStatus("Unsaved changes");
  };

  // Add block
  const addBlock = (type) => {
    if (synced) {
      addSharedBlock(type);
    } else {
      setBlocks((prev) => [
        ...prev,
        {
          id: Date.now().toString(),
          type,
          content: ""
        }
      ]);
    }

    setSaveStatus("Unsaved changes");
  };

  // Delete block
  const deleteBlock = (id) => {
    if (synced) {
      deleteSharedBlock(id);
    } else {
      setBlocks((prev) => prev.filter((block) => block.id !== id));
    }

    setSaveStatus("Unsaved changes");
  };

  // Save document
  const handleSave = async () => {
    try {
      setSaveStatus("Saving...");

      const documentData = {
        title,
        owner: "Bhargavi",
        blocks: blocks.map((block, index) => ({
          type: block.type,
          content: block.content,
          order: index
        }))
      };

      let result;

      if (documentId) {
        result = await updateDocument(documentId, documentData);
      } else {
        result = await createDocument(documentData);
        setDocumentId(result.document._id);
      }

      await loadDocuments();
      setSaveStatus("Saved successfully");
    } catch (error) {
      console.error("Save error:", error);
      setSaveStatus("Save failed");
    }
  };

  // Delete document
  const handleDeleteDocument = async () => {
    if (!documentId) {
      handleNewDocument();
      return;
    }

    if (!window.confirm("Delete this document permanently?")) {
      return;
    }

    try {
      await deleteDocument(documentId);
      setDocumentId(null);
      setTitle("Untitled Document");
      setBlocks([]);
      await loadDocuments();
      setSaveStatus("Document deleted");
    } catch (error) {
      console.error("Delete error:", error);
      setSaveStatus("Delete failed");
    }
  };

  return (
    <div className="app-layout">
      <aside className="sidebar">
        <div className="brand">
          <div className="brand-icon">S</div>
          <h2>SyncDoc</h2>
        </div>

        <button className="create-button" onClick={handleNewDocument}>
          + New Document
        </button>

        <div className="sidebar-section">
          <p className="sidebar-label">WORKSPACE</p>

          <div className="nav-item active">📄 My Documents</div>
          <div className="nav-item">👥 Shared Documents</div>
          <div className="nav-item">🕘 Recent Documents</div>

          <p className="sidebar-label">MY DOCUMENTS</p>

          <div className="document-list">
            {documents.map((doc) => (
              <button
                key={doc._id}
                className={`document-list-item ${
                  documentId === doc._id ? "selected" : ""
                }`}
                onClick={() => openDocument(doc._id)}
              >
                📄 {doc.title}
              </button>
            ))}

            {documents.length === 0 && (
              <small>No saved documents</small>
            )}
          </div>
        </div>

        <div className="sidebar-bottom">
          <div className="user-details">
            <div className="avatar">BP</div>
            <div>
              <strong>Bhargavi</strong>
              <small>My Workspace</small>
            </div>
          </div>
        </div>
      </aside>

      <main className="main-area">
        <header className="top-navigation">
          <div className="breadcrumb">
            My Workspace <span>/</span> My Documents
          </div>

          <div className="top-actions">
            <span className="collaborator-count">
              👥 {userCount} Online
            </span>

            <span className="status-indicator">
              {connected ? "🟢 Collaborating" : "🔴 Disconnected"}
              {" | "}
              {saveStatus}
            </span>

            <div className="top-avatar">BP</div>
          </div>
        </header>

        <section className="workspace">
          <div className="page-heading">
            <div>
              <h1>Document Editor</h1>
              <p>Create and manage your documents in one place.</p>
            </div>
          </div>

          <div className="editor-panel">
            <div className="document-top">
              <div className="document-info">
                <span className="document-icon">📄</span>
                <span>Editing document</span>
              </div>

              <span className="document-status">
                {documentId ? "Saved Document" : "Draft"}
              </span>
            </div>

            <input
              className="document-title"
              value={title}
              onChange={(e) => {
                setTitle(e.target.value);
                setSaveStatus("Unsaved changes");
              }}
              placeholder="Enter document title"
            />

            <p className="document-subtitle">
              Add headings, paragraphs and code blocks to your document.
            </p>

            <div className="editor-toolbar">
              <span className="toolbar-label">INSERT BLOCK</span>

              <div className="toolbar-buttons">
                <button onClick={() => addBlock("heading")}>
                  + Heading
                </button>

                <button onClick={() => addBlock("paragraph")}>
                  + Paragraph
                </button>

                <button onClick={() => addBlock("code")}>
                  + Code
                </button>
              </div>

              <button
                className="save-button"
                onClick={handleSave}
                disabled={loading}
              >
                Save Document
              </button>
            </div>

            <div className="document-content">
              {blocks.map((block) => (
                <div className="content-block" key={block.id}>
                  <div className="block-header">
                    <span>{block.type.toUpperCase()}</span>

                    <button
                      onClick={() => deleteBlock(block.id)}
                      className="delete-button"
                    >
                      Delete
                    </button>
                  </div>

                  {block.type === "heading" ? (
                    <input
                      className="heading-input"
                      value={block.content}
                      placeholder="Enter heading..."
                      onChange={(e) =>
                        updateBlock(block.id, e.target.value)
                      }
                    />
                  ) : (
                    <textarea
                      className={
                        block.type === "code"
                          ? "block-input code-input"
                          : "block-input"
                      }
                      value={block.content}
                      placeholder={`Write your ${block.type} here...`}
                      onChange={(e) =>
                        updateBlock(block.id, e.target.value)
                      }
                    />
                  )}
                </div>
              ))}

              <button
                className="add-another"
                onClick={() => addBlock("paragraph")}
              >
                + Add another block
              </button>

              <button
                className="delete-document-button"
                onClick={handleDeleteDocument}
              >
                Delete Document
              </button>
            </div>
          </div>
        </section>
      </main>
    </div>
  );
}

export default App;