"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.postAddContext = postAddContext;
const spinalAPI_1 = require("../../spinalAPI");
async function postAddContext(buildingId, params) {
    try {
        const spinalApi = spinalAPI_1.SpinalAPI.getInstance();
        const url = spinalApi.createUrlWithPlatformId(buildingId, 'api/v1/groupContext/create');
        const body = {
            contextName: params.contextName,
            childrenType: params.childrenType,
            contextColor: params.contextColor,
            contextIcon: params.contextIcon
        };
        const response = await spinalApi.post(url, body);
        return response.data;
    }
    catch (error) {
        throw error;
    }
}
//# sourceMappingURL=PostAddContext.js.map