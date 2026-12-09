"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.getRoomRefenceObjectsList = getRoomRefenceObjectsList;
const spinalAPI_1 = require("../../spinalAPI"); // chemin relatif à src/requests/building
async function getRoomRefenceObjectsList(platformId, roomDynId) {
    const spinalAPI = spinalAPI_1.SpinalAPI.getInstance();
    const url = spinalAPI.createUrlWithPlatformId(platformId, `api/v1/room/${roomDynId}/reference_Objects_list`);
    let result = await spinalAPI.get(url);
    return result.data;
}
//# sourceMappingURL=getRoomRefenceObjectsList.js.map