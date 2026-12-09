"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.getProcess = getProcess;
const spinalAPI_1 = require("../../spinalAPI"); // chemin relatif à src/requests/building
async function getProcess(building, workflowId) {
    const spinalAPI = spinalAPI_1.SpinalAPI.getInstance();
    const url = spinalAPI.createUrlWithPlatformId(building, `api/v1/workflow/${workflowId}/tree`);
    const res = await spinalAPI.get(url);
    return res.data;
}
//# sourceMappingURL=getWorkflowTree.js.map