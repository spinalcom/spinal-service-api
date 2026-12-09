"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.addTicketDoc = addTicketDoc;
const spinalAPI_1 = require("../../spinalAPI");
async function addTicketDoc(building, ticketId, file) {
    const spinalAPI = spinalAPI_1.SpinalAPI.getInstance();
    const url = spinalAPI.createUrlWithPlatformId(building, `api/v1/ticket/${ticketId}/add_doc`);
    const res = await spinalAPI.post(url, file);
    return res.data;
}
//# sourceMappingURL=postAddDoc.js.map