"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.getFloorList = getFloorList;
const spinalAPI_1 = require("../../spinalAPI"); // chemin relatif à src/requests/building
async function getFloorList(patrimoineId, buildingId) {
    const spinalAPI = spinalAPI_1.SpinalAPI.getInstance();
    const url = spinalAPI.createUrlWithPlatformId(buildingId, 'api/v1/floor/list');
    let result = await spinalAPI.get(url);
    const res = result.data.map((obj) => {
        Object.assign(obj, { buildingId, patrimoineId, color: '#D138DE' });
        return obj;
    });
    return res;
}
//# sourceMappingURL=getFloorList.js.map