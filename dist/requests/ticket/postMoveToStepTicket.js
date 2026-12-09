"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.moveToStepTicket = moveToStepTicket;
const spinalAPI_1 = require("../../spinalAPI"); // chemin relatif à src/requests/building
async function moveToStepTicket(building, ticketId, data) {
    const spinalAPI = spinalAPI_1.SpinalAPI.getInstance();
    const url = spinalAPI.createUrlWithPlatformId(building, `api/v1/ticket/${ticketId}/move_to_step`);
    const res = await spinalAPI.post(url, data);
    return res.data;
}
//# sourceMappingURL=postMoveToStepTicket.js.map