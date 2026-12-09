"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.getNoteList = getNoteList;
const spinalAPI_1 = require("../../spinalAPI");
async function getNoteList(nodeId) {
    const platformId = localStorage.getItem("idBuilding") || "";
    const spinalAPI = spinalAPI_1.SpinalAPI.getInstance();
    const url = spinalAPI.createUrlWithPlatformId(platformId, `api/v1/node/${nodeId}/note_list`);
    const result = await spinalAPI.get(url);
    return result.data;
}
//# sourceMappingURL=getNoteList.js.map