"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.unassignAnalyticFromOrgan = void 0;
exports.deleteAssignAnalytic = deleteAssignAnalytic;
const spinalAPI_1 = require("../../spinalAPI");
/**
 * Unassigns one analysis from an organ (removes its id from the organ's list). `data.removed`
 * is false if it wasn't assigned. 404 if the organ has no assignment file.
 * DELETE /api/v1/analysis/organs/{organName}/analytics/{analyticId}
 */
async function deleteAssignAnalytic(buildingId, organName, analyticId) {
    try {
        const spinalApi = spinalAPI_1.SpinalAPI.getInstance();
        const url = spinalApi.createUrlWithPlatformId(buildingId, `api/v1/analysis/organs/${encodeURIComponent(organName)}/analytics/${analyticId}`);
        const response = await spinalApi.delete(url);
        return response.data;
    }
    catch (error) {
        throw error;
    }
}
exports.unassignAnalyticFromOrgan = deleteAssignAnalytic;
//# sourceMappingURL=deleteAssignAnalytic.js.map