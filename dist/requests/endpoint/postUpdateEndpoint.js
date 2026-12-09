"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.putUpdateEndpoint = putUpdateEndpoint;
const spinalAPI_1 = require("../../spinalAPI");
async function putUpdateEndpoint(buildingId, endpointId, updateType, body) {
    const spinalAPI = spinalAPI_1.SpinalAPI.getInstance();
    const path = `api/v1/endpoint/${endpointId}/update?updateType=${encodeURIComponent(updateType)}`;
    const url = spinalAPI.createUrlWithPlatformId(buildingId, path);
    const res = await spinalAPI.put(url, body);
    return res;
}
//# sourceMappingURL=postUpdateEndpoint.js.map