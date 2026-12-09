"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.getProcessList = getProcessList;
const spinalAPI_1 = require("../../spinalAPI"); // chemin relatif à src/requests/building
async function getProcessList(workflowId) {
    const platformId = localStorage.getItem("idBuilding") || "";
    const spinalAPI = spinalAPI_1.SpinalAPI.getInstance();
    const url = spinalAPI.createUrlWithPlatformId(platformId, `api/v1/workflow/${workflowId}/processList`);
    let result = await spinalAPI.get(url);
    return result.data;
}
//# sourceMappingURL=getWorkflowProcessList.js.map