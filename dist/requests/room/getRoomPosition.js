"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.getRoomPosition = getRoomPosition;
const spinalAPI_1 = require("../../spinalAPI"); // chemin relatif à src/requests/building
async function getRoomPosition(buildingId, roomDynId) {
    const spinalAPI = spinalAPI_1.SpinalAPI.getInstance();
    const url = spinalAPI.createUrlWithPlatformId(buildingId, `api/v1/room/${roomDynId}/get_position`);
    let result = await spinalAPI.get(url);
    return result.data;
}
//# sourceMappingURL=getRoomPosition.js.map