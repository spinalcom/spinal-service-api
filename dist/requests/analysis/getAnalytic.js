"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.getAnalysisAnalytic = void 0;
exports.getAnalytic = getAnalytic;
const spinalAPI_1 = require("../../spinalAPI");
async function getAnalytic(buildingId, analyticId) {
    const spinalApi = spinalAPI_1.SpinalAPI.getInstance();
    const url = spinalApi.createUrlWithPlatformId(buildingId, `api/v1/analysis/analytics/${analyticId}`);
    const response = await spinalApi.get(url);
    return response.data;
}
exports.getAnalysisAnalytic = getAnalytic;
//# sourceMappingURL=getAnalytic.js.map