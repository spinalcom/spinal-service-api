"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.getControlEndpointList = getControlEndpointList;
const spinalAPI_1 = require("../../spinalAPI"); // chemin relatif à src/requests/building
async function getControlEndpointList(buildingId, referenceId) {
    const spinalAPI = spinalAPI_1.SpinalAPI.getInstance();
    const url = spinalAPI.createUrlWithPlatformId(buildingId, `/api/v1/node/${referenceId}/control_endpoint_list`);
    const result = await spinalAPI.get(url, {
        params: {
            "includeDetails": true
        }
    });
    return result.data;
}
//# sourceMappingURL=getControlEndpointList.js.map