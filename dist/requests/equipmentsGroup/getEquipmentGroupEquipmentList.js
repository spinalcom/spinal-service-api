"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.getEquipmentGroupEquipmentList = getEquipmentGroupEquipmentList;
const spinalAPI_1 = require("../../spinalAPI"); // chemin relatif à src/requests/building
async function getEquipmentGroupEquipmentList(buildingId, contextDynId, categoryDynId, groupDynId) {
    const spinalAPI = spinalAPI_1.SpinalAPI.getInstance();
    const url = spinalAPI.createUrlWithPlatformId(buildingId, `api/v1/equipementsGroup/${contextDynId}/category/${categoryDynId}/group/${groupDynId}/equipementList`);
    let result = await spinalAPI.get(url);
    const res = result.data;
    return res;
}
//# sourceMappingURL=getEquipmentGroupEquipmentList.js.map