"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.putChangeWorkflowTicket = putChangeWorkflowTicket;
const spinalAPI_1 = require("../../spinalAPI");
async function putChangeWorkflowTicket(buildingId, ticketId, workflowId, processId) {
    try {
        const spinalApi = spinalAPI_1.SpinalAPI.getInstance();
        const url = spinalApi.createUrlWithPlatformId(buildingId, `api/v1/ticket/${ticketId}/change_workflow`);
        const response = await spinalApi.put(url, { workflowDynamicId: workflowId, processDynamicId: processId });
        return response;
    }
    catch (error) {
        throw error;
    }
}
//# sourceMappingURL=putChangeWorkflowTicket.js.map