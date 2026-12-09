"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.postContexts = postContexts;
const spinalAPI_1 = require("../../spinalAPI");
async function postContexts(buildingId, params) {
    try {
        const spinalApi = spinalAPI_1.SpinalAPI.getInstance();
        const url = spinalApi.createUrlWithPlatformId(buildingId, "api/v1/analysis/contexts");
        const body = {
            contextName: params.contextName
        };
        const response = await spinalApi.post(url, body);
        return response.data;
    }
    catch (error) {
        throw error;
    }
}
//# sourceMappingURL=postContexts.js.map