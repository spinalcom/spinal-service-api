"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.postControlEndpointListMultiple = postControlEndpointListMultiple;
const spinalAPI_1 = require("../../spinalAPI");
async function postControlEndpointListMultiple(buildingId, referenceIds) {
    const spinalAPI = spinalAPI_1.SpinalAPI.getInstance();
    const url = spinalAPI.createUrlWithPlatformId(buildingId, `api/v1/node/control_endpoint_list_multiple`);
    const response = await spinalAPI.post(url, referenceIds);
    return response.data;
}
//# sourceMappingURL=postControlEndpointListMultiple.js.map