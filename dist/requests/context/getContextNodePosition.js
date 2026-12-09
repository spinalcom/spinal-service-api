"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.getContextNodePosition = getContextNodePosition;
const spinalAPI_1 = require("../../spinalAPI"); // chemin relatif à src/requests/building
async function getContextNodePosition(buildingId, contextId, nodeId) {
    const spinalAPI = spinalAPI_1.SpinalAPI.getInstance();
    const url = spinalAPI.createUrlWithPlatformId(buildingId, `/api/v1/context/${contextId}/node/${nodeId}/get_position`);
    const result = await spinalAPI.get(url);
    return result.data;
}
//# sourceMappingURL=getContextNodePosition.js.map