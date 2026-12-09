"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.getEquipmentGroupCategoryList = getEquipmentGroupCategoryList;
const spinalAPI_1 = require("../../spinalAPI"); // chemin relatif à src/requests/building
async function getEquipmentGroupCategoryList(patrimoineId, buildingId, contextDynId) {
    const spinalAPI = spinalAPI_1.SpinalAPI.getInstance();
    const url = spinalAPI.createUrlWithPlatformId(buildingId, `api/v1/equipementsGroup/${contextDynId}/category_list`);
    let result = await spinalAPI.get(url);
    const res = result.data;
    return res;
}
//# sourceMappingURL=getEquipmentGroupCategoryList.js.map