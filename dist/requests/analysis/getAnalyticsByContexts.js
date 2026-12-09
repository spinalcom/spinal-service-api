"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.getAnalyticsBycontexts = getAnalyticsBycontexts;
const spinalAPI_1 = require("../../spinalAPI"); // chemin relatif à src/requests/building
async function getAnalyticsBycontexts(buildingId, contextId) {
    const spinalAPI = spinalAPI_1.SpinalAPI.getInstance();
    const url = spinalAPI.createUrlWithPlatformId(buildingId, `/api/v1/analysis/contexts/${contextId}/analytics`);
    const result = await spinalAPI.get(url);
    return result.data;
}
//# sourceMappingURL=getAnalyticsByContexts.js.map