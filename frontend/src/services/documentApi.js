const API_URL = "http://localhost:5000/api/documents";

// Get all documents
export const getDocuments = async () => {
    const response = await fetch(API_URL);

    if (!response.ok) {
        throw new Error("Unable to fetch documents");
    }

    return response.json();
};

// Get document by ID
export const getDocument = async (id) => {
    const response = await fetch(`${API_URL}/${id}`);

    if (!response.ok) {
        throw new Error("Unable to fetch document");
    }

    return response.json();
};

// Create document
export const createDocument = async (data) => {
    const response = await fetch(API_URL, {
        method: "POST",
        headers: {
            "Content-Type": "application/json"
        },
        body: JSON.stringify(data)
    });

    if (!response.ok) {
        throw new Error("Unable to create document");
    }

    return response.json();
};

// Update document
export const updateDocument = async (id, data) => {
    const response = await fetch(`${API_URL}/${id}`, {
        method: "PUT",
        headers: {
            "Content-Type": "application/json"
        },
        body: JSON.stringify(data)
    });

    if (!response.ok) {
        throw new Error("Unable to update document");
    }

    return response.json();
};

// Delete document
export const deleteDocument = async (id) => {
    const response = await fetch(`${API_URL}/${id}`, {
        method: "DELETE"
    });

    if (!response.ok) {
        throw new Error("Unable to delete document");
    }

    return response.json();
};