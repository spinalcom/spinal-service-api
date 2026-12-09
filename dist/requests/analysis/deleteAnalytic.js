"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.deleteAnalysisAnalytic = void 0;
exports.deleteAnalytic = deleteAnalytic;
const spinalAPI_1 = require("../../spinalAPI");
async function deleteAnalytic(buildingId, analyticId) {
    try {
        const spinalApi = spinalAPI_1.SpinalAPI.getInstance();
        const url = spinalApi.createUrlWithPlatformId(buildingId, `api/v1/analysis/analytics/${analyticId}`);
        const response = await spinalApi.delete(url);
        return response.data;
    }
    catch (error) {
        throw error;
    }
}
exports.deleteAnalysisAnalytic = deleteAnalytic;
//# sourceMappingURL=deleteAnalytic.js.map