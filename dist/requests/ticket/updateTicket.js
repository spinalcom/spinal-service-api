"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.modify_ticket = modify_ticket;
const spinalAPI_1 = require("../../spinalAPI"); // chemin relatif à src/requests/building
async function modify_ticket(building, ticketId, data) {
    const spinalAPI = spinalAPI_1.SpinalAPI.getInstance();
    const url = spinalAPI.createUrlWithPlatformId(building, `api/v1/ticket/${ticketId}/update`);
    const res = await spinalAPI.put(url, data);
    return res.data;
}
//# sourceMappingURL=updateTicket.js.map