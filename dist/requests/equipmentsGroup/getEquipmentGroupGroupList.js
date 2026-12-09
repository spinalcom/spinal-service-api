"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.getEquipmentGroupGroupList = getEquipmentGroupGroupList;
const spinalAPI_1 = require("../../spinalAPI"); // chemin relatif à src/requests/building
async function getEquipmentGroupGroupList(patrimoineId, buildingId, contextDynId, categoryDynId) {
    const spinalAPI = spinalAPI_1.SpinalAPI.getInstance();
    const url = spinalAPI.createUrlWithPlatformId(buildingId, `api/v1/equipementsGroup/${contextDynId}/category/${categoryDynId}/group_list`);
    let result = await spinalAPI.get(url);
    const res = result.data;
    return res;
}
//# sourceMappingURL=getEquipmentGroupGroupList.js.map