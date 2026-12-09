"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.postUnarchiveTicket = postUnarchiveTicket;
const spinalAPI_1 = require("../../spinalAPI"); // chemin relatif à src/requests/building
async function postUnarchiveTicket(buildingId, ticketId, data) {
    try {
        const spinalAPI = spinalAPI_1.SpinalAPI.getInstance();
        const url = spinalAPI.createUrlWithPlatformId(buildingId, `api/v1/ticket/${ticketId}/unarchive`);
        const res = await spinalAPI.post(url, data);
        return res.data;
    }
    catch (error) {
        throw error;
    }
}
//# sourceMappingURL=PostUnarchiveTicket.js.map