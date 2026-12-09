"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.getFloorRoomList2 = getFloorRoomList2;
const spinalAPI_1 = require("../../spinalAPI"); // chemin relatif à src/requests/building
async function getFloorRoomList2(buildingId, floorDynId) {
    const spinalAPI = spinalAPI_1.SpinalAPI.getInstance();
    const url = spinalAPI.createUrlWithPlatformId(buildingId, `api/v1/floor/${floorDynId}/room_list`);
    const result = await spinalAPI.get(url);
    return result.data;
}
//# sourceMappingURL=getFloorRoomList2.js.map