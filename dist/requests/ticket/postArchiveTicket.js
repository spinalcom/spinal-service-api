"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.postArchiveTicket = postArchiveTicket;
const spinalAPI_1 = require("../../spinalAPI"); // chemin relatif à src/requests/building
async function postArchiveTicket(building, ticketId, data) {
    const spinalAPI = spinalAPI_1.SpinalAPI.getInstance();
    const url = spinalAPI.createUrlWithPlatformId(building, `api/v1/ticket/${ticketId}/archive`);
    const res = await spinalAPI.post(url, data);
    return res.data;
}
//# sourceMappingURL=postArchiveTicket.js.map