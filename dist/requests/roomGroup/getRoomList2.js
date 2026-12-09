"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.getRoomList2 = getRoomList2;
const spinalAPI_1 = require("../../spinalAPI"); // chemin relatif à src/requests/building
async function getRoomList2(buildingId, contextDynId, categoryDynId, groupDynId) {
    try {
        const spinalAPI = spinalAPI_1.SpinalAPI.getInstance();
        const url = spinalAPI.createUrlWithPlatformId(buildingId, `api/v1/roomsGroup/${contextDynId}/category/${categoryDynId}/group/${groupDynId}/roomList`);
        let result = await spinalAPI.get(url);
        return result.data;
    }
    catch (error) {
        throw error;
    }
}
//# sourceMappingURL=getRoomList2.js.map