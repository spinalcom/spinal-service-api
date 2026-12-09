"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.getAnalysisAnalyticOptions = void 0;
exports.getAnalyticOptions = getAnalyticOptions;
const spinalAPI_1 = require("../../spinalAPI");
async function getAnalyticOptions() {
    const spinalApi = spinalAPI_1.SpinalAPI.getInstance();
    const url = spinalApi.createUrl("api/v1/analysis/analyticOptions");
    const response = await spinalApi.get(url);
    return response.data;
}
exports.getAnalysisAnalyticOptions = getAnalyticOptions;
//# sourceMappingURL=getAnalyticOptions.js.map