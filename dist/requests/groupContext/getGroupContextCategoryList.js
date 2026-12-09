"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.getGroupContextCategoryList = getGroupContextCategoryList;
const spinalAPI_1 = require("../../spinalAPI"); // chemin relatif à src/requests/building
async function getGroupContextCategoryList(patrimoineId, buildingId, contextDynId) {
    const spinalAPI = spinalAPI_1.SpinalAPI.getInstance();
    const url = spinalAPI.createUrlWithPlatformId(buildingId, `api/v1/groupeContext/${contextDynId}/category_list`);
    let result = await spinalAPI.get(url);
    const res = result.data.map((obj) => {
        Object.assign(obj, { patrimoineId, buildingId, req: 'CategoryList' });
        return obj;
    });
    return res;
}
//# sourceMappingURL=getGroupContextCategoryList.js.map