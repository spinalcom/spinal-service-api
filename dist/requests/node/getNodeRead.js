"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.getNodeRead = getNodeRead;
const spinalAPI_1 = require("../../spinalAPI"); // chemin relatif à src/requests/building
async function getNodeRead(buildingId, roomDynId) {
    const spinalAPI = spinalAPI_1.SpinalAPI.getInstance();
    const url = spinalAPI.createUrlWithPlatformId(buildingId, `api/v1/node/${roomDynId}/read`);
    let result = await spinalAPI.get(url);
    return result.data;
}
//# sourceMappingURL=getNodeRead.js.map