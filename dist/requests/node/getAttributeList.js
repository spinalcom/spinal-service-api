"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.getAttributeList = getAttributeList;
const spinalAPI_1 = require("../../spinalAPI"); // chemin relatif à src/requests/building
async function getAttributeList(buildingId, referenceId) {
    const spinalAPI = spinalAPI_1.SpinalAPI.getInstance();
    const url = spinalAPI.createUrlWithPlatformId(buildingId, `/api/v1/node/${referenceId}/attribute_list`);
    const result = await spinalAPI.get(url);
    return result.data;
}
//# sourceMappingURL=getAttributeList.js.map