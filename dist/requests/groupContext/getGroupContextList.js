"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.getGroupContextList = getGroupContextList;
const spinalAPI_1 = require("../../spinalAPI");
async function getGroupContextList(buildingId) {
    const spinalAPI = spinalAPI_1.SpinalAPI.getInstance();
    const url = spinalAPI.createUrlWithPlatformId(buildingId, `api/v1/groupContext/list`);
    const result = await spinalAPI.get(url);
    return result.data;
}
//# sourceMappingURL=getGroupContextList.js.map