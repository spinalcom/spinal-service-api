"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.postAnalyticsByContexts = void 0;
exports.postAnalysticsByContexts = postAnalysticsByContexts;
const spinalAPI_1 = require("../../spinalAPI");
async function postAnalysticsByContexts(buildingId, contextId, params) {
    try {
        const spinalApi = spinalAPI_1.SpinalAPI.getInstance();
        const url = spinalApi.createUrlWithPlatformId(buildingId, `api/v1/analysis/contexts/${contextId}/analytics`);
        const body = params;
        const response = await spinalApi.post(url, body);
        return response.data;
    }
    catch (error) {
        throw error;
    }
}
exports.postAnalyticsByContexts = postAnalysticsByContexts;
//# sourceMappingURL=postAnalysticsByContexts.js.map