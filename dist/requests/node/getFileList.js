"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.getNodeFileList = getNodeFileList;
const spinalAPI_1 = require("../../spinalAPI");
async function getNodeFileList(nodeId) {
    const platformId = localStorage.getItem("idBuilding") || "";
    const spinalAPI = spinalAPI_1.SpinalAPI.getInstance();
    const url = spinalAPI.createUrlWithPlatformId(platformId, `api/v1/node/${nodeId}/file_list`);
    const result = await spinalAPI.get(url);
    return result.data;
}
//# sourceMappingURL=getFileList.js.map