"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.getAnalysisOrganAssignments = void 0;
exports.getOrganAssignments = getOrganAssignments;
const spinalAPI_1 = require("../../spinalAPI");
/**
 * Lists every organ-analysis instance that has an assignment file, with its enabled flag and
 * the analysis ids it manages. GET /api/v1/analysis/organs
 */
async function getOrganAssignments(buildingId) {
    try {
        const spinalApi = spinalAPI_1.SpinalAPI.getInstance();
        const url = spinalApi.createUrlWithPlatformId(buildingId, `api/v1/analysis/organs`);
        const response = await spinalApi.get(url);
        return response.data;
    }
    catch (error) {
        throw error;
    }
}
exports.getAnalysisOrganAssignments = getOrganAssignments;
//# sourceMappingURL=getOrganAssignments.js.map