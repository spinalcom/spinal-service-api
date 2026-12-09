"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.createTicket = createTicket;
const spinalAPI_1 = require("../../spinalAPI"); // chemin relatif à src/requests/building
async function createTicket(building, data) {
    const spinalAPI = spinalAPI_1.SpinalAPI.getInstance();
    const url = spinalAPI.createUrlWithPlatformId(building, "api/v1/ticket/create_ticket");
    const res = await spinalAPI.post(url, data);
    return res.data;
}
//# sourceMappingURL=createTicket.js.map