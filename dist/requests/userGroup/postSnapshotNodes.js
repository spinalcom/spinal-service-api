"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.postSnapshotNode = postSnapshotNode;
const spinalAPI_1 = require("../../spinalAPI");
async function postSnapshotNode(buildingId) {
    try {
        const spinalApi = spinalAPI_1.SpinalAPI.getInstance();
        const url = spinalApi.createUrlWithPlatformId(buildingId, 'api/v1/snapshot/nodes');
        const response = await spinalApi.post(url);
        return response.data;
    }
    catch (error) {
        console.error("Error posting snapshot node:", error);
        throw error;
    }
}
//# sourceMappingURL=postSnapshotNodes.js.map