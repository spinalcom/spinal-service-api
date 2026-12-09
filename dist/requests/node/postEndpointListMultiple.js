"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.postEndpointListMultiple = postEndpointListMultiple;
const spinalAPI_1 = require("../../spinalAPI");
async function postEndpointListMultiple(buildingId, referenceIds) {
    const spinalAPI = spinalAPI_1.SpinalAPI.getInstance();
    const url = spinalAPI.createUrlWithPlatformId(buildingId, `api/v1/node/endpoint_list_multiple`);
    const response = await spinalAPI.post(url, referenceIds);
    return response.data;
}
//# sourceMappingURL=postEndpointListMultiple.js.map