import * as Y from "yjs";
import { WebsocketProvider } from "y-websocket";

const WS_URL = "ws://localhost:1234";

export const connectToDocument = (documentId) => {
    const ydoc = new Y.Doc();

    const provider = new WebsocketProvider(
        WS_URL,
        `syncdoc-${documentId}`,
        ydoc
    );

    const yBlocks = ydoc.getArray("blocks");

    return {
        ydoc,
        provider,
        yBlocks
    };
};