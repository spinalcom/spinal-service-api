"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.getFloorRefenceObjectsList = getFloorRefenceObjectsList;
const spinalAPI_1 = require("../../spinalAPI"); // chemin relatif à src/requests/building
async function getFloorRefenceObjectsList(platformId, floorDynId) {
    const spinalAPI = spinalAPI_1.SpinalAPI.getInstance();
    const url = spinalAPI.createUrlWithPlatformId(platformId, `api/v1/floor/${floorDynId}/reference_Objects_list`);
    let result = await spinalAPI.get(url);
    return result.data;
}
//# sourceMappingURL=getFloorRefenceObjectsList.js.map