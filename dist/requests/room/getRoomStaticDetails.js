"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.getRoomStaticDetails = getRoomStaticDetails;
const spinalAPI_1 = require("../../spinalAPI"); // chemin relatif à src/requests/building
async function getRoomStaticDetails(buildingId, roomDynId) {
    const spinalAPI = spinalAPI_1.SpinalAPI.getInstance();
    const url = spinalAPI.createUrlWithPlatformId(buildingId, `api/v1/room/${roomDynId}/read_static_details`);
    let result = await spinalAPI.get(url);
    return result.data;
}
//# sourceMappingURL=getRoomStaticDetails.js.map