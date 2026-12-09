"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.getGroupContextGroupList = getGroupContextGroupList;
const spinalAPI_1 = require("../../spinalAPI"); // chemin relatif à src/requests/building
async function getGroupContextGroupList(patrimoineId, buildingId, contextDynId, categoryDynId) {
    const spinalAPI = spinalAPI_1.SpinalAPI.getInstance();
    const url = spinalAPI.createUrlWithPlatformId(buildingId, `api/v1/groupeContext/${contextDynId}/category/${categoryDynId}/group_list`);
    let result = await spinalAPI.get(url);
    const res = result.data.map((obj) => {
        Object.assign(obj, { patrimoineId, buildingId, req: 'GroupList' });
        return obj;
    });
    return res;
}
//# sourceMappingURL=getGroupContextGroupList.js.map