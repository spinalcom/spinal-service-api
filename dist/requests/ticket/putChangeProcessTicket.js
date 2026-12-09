"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.putChangeProcessTicket = putChangeProcessTicket;
const spinalAPI_1 = require("../../spinalAPI");
async function putChangeProcessTicket(buildingId, ticketId, processId) {
    try {
        const spinalApi = spinalAPI_1.SpinalAPI.getInstance();
        const url = spinalApi.createUrlWithPlatformId(buildingId, `api/v1/ticket/${ticketId}/change_process`);
        const response = await spinalApi.put(url, { processDynamicId: processId });
        return response;
    }
    catch (error) {
        throw error;
    }
}
//# sourceMappingURL=putChangeProcessTicket.js.map