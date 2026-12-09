"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.postUpdateContext = postUpdateContext;
const spinalAPI_1 = require("../../spinalAPI");
async function postUpdateContext(buildingId, id, params) {
    try {
        const spinalApi = spinalAPI_1.SpinalAPI.getInstance();
        const url = spinalApi.createUrlWithPlatformId(buildingId, `api/v1/groupContext/${id}/update`);
        const body = {
            newContextName: params.newContextName,
        };
        const response = await spinalApi.put(url, body);
        return response.data;
    }
    catch (error) {
        throw error;
    }
}
//# sourceMappingURL=PostUpdateContext.js.map