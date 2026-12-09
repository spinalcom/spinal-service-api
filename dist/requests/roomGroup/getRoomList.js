"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.getRoomList = getRoomList;
const spinalAPI_1 = require("../../spinalAPI"); // chemin relatif à src/requests/building
async function getRoomList(patrimoineId, buildingId, contextDynId, categoryDynId, groupDynId) {
    const spinalAPI = spinalAPI_1.SpinalAPI.getInstance();
    const url = spinalAPI.createUrlWithPlatformId(buildingId, `api/v1/roomsGroup/${contextDynId}/category/${categoryDynId}/group/${groupDynId}/roomList`);
    let result = await spinalAPI.get(url);
    const res = result.data.map((obj) => {
        Object.assign(obj, { patrimoineId, buildingId });
        return obj;
    });
    return res;
}
//# sourceMappingURL=getRoomList.js.map