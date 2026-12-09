"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.getTicketList = getTicketList;
const spinalAPI_1 = require("../../spinalAPI"); // chemin relatif à src/requests/building
async function getTicketList(nodeId) {
    const platformId = localStorage.getItem("idBuilding") || "";
    const spinalAPI = spinalAPI_1.SpinalAPI.getInstance();
    const url = spinalAPI.createUrlWithPlatformId(platformId, `api/v1/node/${nodeId}/ticket_list`);
    let result = await spinalAPI.get(url);
    return result.data;
}
//# sourceMappingURL=getTicketList.js.map