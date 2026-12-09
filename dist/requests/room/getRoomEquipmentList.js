"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.getRoomEquipmentList = getRoomEquipmentList;
const spinalAPI_1 = require("../../spinalAPI"); // chemin relatif à src/requests/building
async function getRoomEquipmentList(buildingId, roomDynId) {
    const spinalAPI = spinalAPI_1.SpinalAPI.getInstance();
    const url = spinalAPI.createUrlWithPlatformId(buildingId, `api/v1/room/${roomDynId}/equipement_list`);
    let result = await spinalAPI.get(url);
    const res = result.data;
    return res;
}
//# sourceMappingURL=getRoomEquipmentList.js.map