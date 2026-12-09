"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.executeAnalytic = void 0;
exports.postExecuteAnalytic = postExecuteAnalytic;
const spinalAPI_1 = require("../../spinalAPI");
async function postExecuteAnalytic(buildingId, analyticId) {
    try {
        const spinalApi = spinalAPI_1.SpinalAPI.getInstance();
        const url = spinalApi.createUrlWithPlatformId(buildingId, `api/v1/analysis/analytics/${analyticId}/execute`);
        const response = await spinalApi.post(url);
        return response.data;
    }
    catch (error) {
        throw error;
    }
}
exports.executeAnalytic = postExecuteAnalytic;
//# sourceMappingURL=postExecuteAnalytic.js.map