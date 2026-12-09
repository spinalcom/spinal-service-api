"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.getTicketDetails = getTicketDetails;
const spinalAPI_1 = require("../../spinalAPI"); // chemin relatif à src/requests/building
async function getTicketDetails(ticketId) {
    const platformId = localStorage.getItem("idBuilding") || "";
    const spinalAPI = spinalAPI_1.SpinalAPI.getInstance();
    const url = spinalAPI.createUrlWithPlatformId(platformId, `api/v1/ticket/${ticketId}/read_details`);
    const result = await spinalAPI.get(url);
    return result.data;
}
//# sourceMappingURL=getTicketDetails.js.map