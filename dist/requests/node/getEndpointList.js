"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.getEndpointList = getEndpointList;
const spinalAPI_1 = require("../../spinalAPI"); // chemin relatif à src/requests/building
async function getEndpointList(buildingId, referenceId) {
    const spinalAPI = spinalAPI_1.SpinalAPI.getInstance();
    const url = spinalAPI.createUrlWithPlatformId(buildingId, `/api/v1/node/${referenceId}/endpoint_list`);
    const result = await spinalAPI.get(url, {
        params: {
            "includeDetails": true
        }
    });
    return result.data;
}
//# sourceMappingURL=getEndpointList.js.map