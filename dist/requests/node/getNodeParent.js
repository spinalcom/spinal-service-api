"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.getNodeParent = getNodeParent;
const spinalAPI_1 = require("../../spinalAPI"); // chemin relatif à src/requests/building
async function getNodeParent(buildingId, referenceIds) {
    const spinalAPI = spinalAPI_1.SpinalAPI.getInstance();
    const url = spinalAPI.createUrlWithPlatformId(buildingId, `api/v1/node/${referenceIds}/parents`);
    let result = await spinalAPI.get(url);
    return result.data;
}
//# sourceMappingURL=getNodeParent.js.map