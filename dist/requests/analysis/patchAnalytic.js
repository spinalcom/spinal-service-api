"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.patchAnalysisAnalytic = void 0;
exports.patchAnalytic = patchAnalytic;
const spinalAPI_1 = require("../../spinalAPI");
async function patchAnalytic(analyticId, params) {
    const spinalApi = spinalAPI_1.SpinalAPI.getInstance();
    const url = spinalApi.createUrl(`api/v1/analysis/analytics/${analyticId}`);
    const response = await spinalApi.patch(url, params);
    return response.data;
}
exports.patchAnalysisAnalytic = patchAnalytic;
//# sourceMappingURL=patchAnalytic.js.map