import { useEffect, useRef, useState } from "react";
import * as Y from "yjs";
import { connectToDocument } from "../services/collaboration";

const createYBlock = (block) => {
    const yBlock = new Y.Map();

    yBlock.set("id", String(block.id));
    yBlock.set("type", block.type);

    const content = new Y.Text();
    content.insert(0, block.content || "");

    yBlock.set("content", content);

    return yBlock;
};

const convertYBlocks = (yBlocks) => {
    return yBlocks.toArray().map((block) => ({
        id: block.get("id"),
        type: block.get("type"),
        content: block.get("content").toString()
    }));
};

export default function useCollaboration(documentId, initialBlocks) {
    const [connected, setConnected] = useState(false);
    const [synced, setSynced] = useState(false);
    const [sharedBlocks, setSharedBlocks] = useState([]);
    const [collaborators, setCollaborators] = useState([]);
    const [userCount, setUserCount] = useState(0);
    const yBlocksRef = useRef(null);
    const initialBlocksRef = useRef(initialBlocks);

    useEffect(() => {
        initialBlocksRef.current = initialBlocks;
    }, [initialBlocks]);

    useEffect(() => {
        setSynced(false);
        setConnected(false);

        const { ydoc, provider, yBlocks } =
            connectToDocument(documentId || "draft");

        yBlocksRef.current = yBlocks;
        const awareness = provider.awareness;

awareness.setLocalStateField("user", {
    name: "Bhargavi",
    color: "#4F46E5"
});

const handleAwarenessChange = () => {
    const users = Array.from(awareness.getStates().entries())
        .filter(([clientId, state]) => state.user)
        .map(([clientId, state]) => ({
            clientId,
            name: state.user.name,
            color: state.user.color
        }));

    setCollaborators(users);
    setUserCount(users.length);
};

awareness.on("change", handleAwarenessChange);
handleAwarenessChange();

        const updateReactState = () => {
            setSharedBlocks(convertYBlocks(yBlocks));
        };

        const handleConnection = (event) => {
            setConnected(event.status === "connected");
        };

        const handleSync = (isSynced) => {
            if (!isSynced) return;

            if (yBlocks.length === 0) {
                ydoc.transact(() => {
                    initialBlocksRef.current.forEach((block) => {
                        yBlocks.push([createYBlock(block)]);
                    });
                });
            }

            updateReactState();
            setSynced(true);
        };

        yBlocks.observeDeep(updateReactState);
        provider.on("status", handleConnection);
        provider.on("sync", handleSync);

        return () => {
	    awareness.off("change", handleAwarenessChange);
awareness.setLocalState(null);
setCollaborators([]);
setUserCount(0);
            yBlocks.unobserveDeep(updateReactState);
            provider.off("status", handleConnection);
            provider.off("sync", handleSync);
            provider.destroy();
            ydoc.destroy();
            yBlocksRef.current = null;
        };
    }, [documentId]);

    const updateSharedBlock = (id, value) => {
        const yBlocks = yBlocksRef.current;
        if (!yBlocks) return;

        const block = yBlocks.toArray().find(
            (item) => item.get("id") === String(id)
        );

        if (!block) return;

        const content = block.get("content");

        content.delete(0, content.length);
        content.insert(0, value);
    };

    const addSharedBlock = (type) => {
        const yBlocks = yBlocksRef.current;
        if (!yBlocks) return;

        yBlocks.push([
            createYBlock({
                id: Date.now(),
                type,
                content: ""
            })
        ]);
    };

    const deleteSharedBlock = (id) => {
        const yBlocks = yBlocksRef.current;
        if (!yBlocks) return;

        const index = yBlocks.toArray().findIndex(
            (item) => item.get("id") === String(id)
        );

        if (index !== -1) {
            yBlocks.delete(index, 1);
        }
    };
    return {
    connected,
    synced,
    sharedBlocks,
    collaborators,
    userCount,
    updateSharedBlock,
    addSharedBlock,
    deleteSharedBlock
  };

}