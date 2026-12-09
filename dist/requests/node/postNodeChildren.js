"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.postNodeChildren = postNodeChildren;
const spinalAPI_1 = require("../../spinalAPI"); // chemin relatif à src/requests/building
async function postNodeChildren(buildingId, id, body) {
    const spinalAPI = spinalAPI_1.SpinalAPI.getInstance();
    const url = spinalAPI.createUrlWithPlatformId(buildingId, `/api/v1/node/${id}/children`);
    const result = await spinalAPI.post(url, body);
    return result.data;
}
//# sourceMappingURL=postNodeChildren.js.map