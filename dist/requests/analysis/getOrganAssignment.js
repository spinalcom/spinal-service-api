"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.getAnalysisOrganAssignment = void 0;
exports.getOrganAssignment = getOrganAssignment;
const spinalAPI_1 = require("../../spinalAPI");
/**
 * Gets one organ's assignment record. If the organ has no file yet, `exists` is false and the
 * record carries run-all defaults. GET /api/v1/analysis/organs/{organName}/assignment
 */
async function getOrganAssignment(buildingId, organName) {
    try {
        const spinalApi = spinalAPI_1.SpinalAPI.getInstance();
        const url = spinalApi.createUrlWithPlatformId(buildingId, `api/v1/analysis/organs/${encodeURIComponent(organName)}/assignment`);
        const response = await spinalApi.get(url);
        return response.data;
    }
    catch (error) {
        throw error;
    }
}
exports.getAnalysisOrganAssignment = getOrganAssignment;
//# sourceMappingURL=getOrganAssignment.js.map