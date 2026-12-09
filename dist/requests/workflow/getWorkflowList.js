"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.getWorkflowList = getWorkflowList;
const spinalAPI_1 = require("../../spinalAPI"); // chemin relatif à src/requests/building
async function getWorkflowList() {
    const platformId = localStorage.getItem("idBuilding") || "";
    const spinalAPI = spinalAPI_1.SpinalAPI.getInstance();
    const url = spinalAPI.createUrlWithPlatformId(platformId, "api/v1/workflow/list");
    let result = await spinalAPI.get(url);
    return result.data;
}
//# sourceMappingURL=getWorkflowList.js.map