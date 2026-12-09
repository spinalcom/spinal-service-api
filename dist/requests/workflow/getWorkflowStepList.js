"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.getStepList = getStepList;
const spinalAPI_1 = require("../../spinalAPI"); // chemin relatif à src/requests/building
async function getStepList(workflowId, processId) {
    const platformId = localStorage.getItem("idBuilding") || "";
    const spinalAPI = spinalAPI_1.SpinalAPI.getInstance();
    const url = spinalAPI.createUrlWithPlatformId(platformId, `api/v1/workflow/${workflowId}/process/${processId}/stepList`);
    let result = await spinalAPI.get(url);
    return result.data;
}
//# sourceMappingURL=getWorkflowStepList.js.map