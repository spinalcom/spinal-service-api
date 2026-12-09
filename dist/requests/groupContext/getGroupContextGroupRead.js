"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.getGroupContextGroupRead = getGroupContextGroupRead;
const spinalAPI_1 = require("../../spinalAPI"); // chemin relatif à src/requests/building
async function getGroupContextGroupRead(patrimoineId, buildingId, contextDynId, categoryDynId, groupDynId) {
    const spinalAPI = spinalAPI_1.SpinalAPI.getInstance();
    const url = spinalAPI.createUrlWithPlatformId(buildingId, `api/v1/groupContext/${contextDynId}/category/${categoryDynId}/group/${groupDynId}/read`);
    let result = await spinalAPI.get(url);
    const res = result.data.map((obj) => {
        Object.assign(obj, { patrimoineId, buildingId, req: 'EquipementList' });
        return obj;
    });
    return res;
}
//# sourceMappingURL=getGroupContextGroupRead.js.map