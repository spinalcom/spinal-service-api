"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.getTicketDetailsMultiple = getTicketDetailsMultiple;
const spinalAPI_1 = require("../../spinalAPI"); // chemin relatif à src/requests/building
async function getTicketDetailsMultiple(ticketIds) {
    const platformId = localStorage.getItem("idBuilding") || "";
    const spinalAPI = spinalAPI_1.SpinalAPI.getInstance();
    const url = spinalAPI.createUrlWithPlatformId(platformId, `api/v1/ticket/read_details_multiple`);
    let result = await spinalAPI.post(url, ticketIds);
    return result.data;
}
//# sourceMappingURL=postTicketReadDetailsMultiple.js.map