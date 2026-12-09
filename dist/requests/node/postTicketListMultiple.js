"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.postTicketListMultiple = postTicketListMultiple;
const spinalAPI_1 = require("../../spinalAPI"); // chemin relatif à src/requests/building
async function postTicketListMultiple(stepIds) {
    const platformId = localStorage.getItem("idBuilding") || "";
    const spinalAPI = spinalAPI_1.SpinalAPI.getInstance();
    const url = spinalAPI.createUrlWithPlatformId(platformId, `api/v1/node/ticket_list_multiple`);
    let result = await spinalAPI.post(url, stepIds);
    return result.data;
}
//# sourceMappingURL=postTicketListMultiple.js.map