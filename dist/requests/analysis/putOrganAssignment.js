"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.setAnalysisOrganAssignment = void 0;
exports.putOrganAssignment = putOrganAssignment;
const spinalAPI_1 = require("../../spinalAPI");
/**
 * Sets an organ's assignment: toggles `enabled` and/or replaces the `analytics` list. Creates
 * the organ's file if it doesn't exist yet. PUT /api/v1/analysis/organs/{organName}/assignment
 */
async function putOrganAssignment(buildingId, organName, params) {
    try {
        const spinalApi = spinalAPI_1.SpinalAPI.getInstance();
        const url = spinalApi.createUrlWithPlatformId(buildingId, `api/v1/analysis/organs/${encodeURIComponent(organName)}/assignment`);
        const response = await spinalApi.put(url, params);
        return response.data;
    }
    catch (error) {
        throw error;
    }
}
exports.setAnalysisOrganAssignment = putOrganAssignment;
//# sourceMappingURL=putOrganAssignment.js.map