"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.assignAnalyticToOrgan = void 0;
exports.postAssignAnalytic = postAssignAnalytic;
const spinalAPI_1 = require("../../spinalAPI");
/**
 * Assigns one analysis to an organ (adds its id to the organ's list; creates the file if
 * needed). Idempotent — `data.added` is false if it was already assigned.
 * POST /api/v1/analysis/organs/{organName}/analytics/{analyticId}
 */
async function postAssignAnalytic(buildingId, organName, analyticId) {
    try {
        const spinalApi = spinalAPI_1.SpinalAPI.getInstance();
        const url = spinalApi.createUrlWithPlatformId(buildingId, `api/v1/analysis/organs/${encodeURIComponent(organName)}/analytics/${analyticId}`);
        const response = await spinalApi.post(url);
        return response.data;
    }
    catch (error) {
        throw error;
    }
}
exports.assignAnalyticToOrgan = postAssignAnalytic;
//# sourceMappingURL=postAssignAnalytic.js.map