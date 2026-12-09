"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.updateAnalytic = exports.putAnalysisAnalytic = void 0;
exports.putAnalytic = putAnalytic;
const spinalAPI_1 = require("../../spinalAPI");
async function putAnalytic(analyticId, params) {
    const spinalApi = spinalAPI_1.SpinalAPI.getInstance();
    const url = spinalApi.createUrl(`api/v1/analysis/analytics/${analyticId}`);
    const response = await spinalApi.put(url, params);
    return response.data;
}
exports.putAnalysisAnalytic = putAnalytic;
exports.updateAnalytic = putAnalytic;
//# sourceMappingURL=putAnalytic.js.map