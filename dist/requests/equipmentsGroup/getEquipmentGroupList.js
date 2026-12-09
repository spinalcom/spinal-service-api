"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.getEquipmentGroupList = getEquipmentGroupList;
const spinalAPI_1 = require("../../spinalAPI"); // chemin relatif à src/requests/building
async function getEquipmentGroupList(patrimoineId, buildingId, floorId, floorDynId) {
    const spinalAPI = spinalAPI_1.SpinalAPI.getInstance();
    const url = spinalAPI.createUrlWithPlatformId(buildingId, `api/v1/equipementsGroup/list`);
    let result = await spinalAPI.get(url);
    const res = result.data.map((obj) => {
        Object.assign(obj, { patrimoineId, buildingId, floorId, color: '#ded638' });
        return obj;
    });
    return res;
}
//# sourceMappingURL=getEquipmentGroupList.js.map