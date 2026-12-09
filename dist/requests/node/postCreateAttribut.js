"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.postCreateAttribut = postCreateAttribut;
const spinalAPI_1 = require("../../spinalAPI"); // chemin relatif à src/requests/building
async function postCreateAttribut(buildingId, referenceId, categoryId, formattedData) {
    const spinalAPI = spinalAPI_1.SpinalAPI.getInstance();
    const url = spinalAPI.createUrlWithPlatformId(buildingId, `/api/v1/node/${referenceId}/category/${categoryId}/attribut/create`);
    const result = await spinalAPI.post(url, formattedData);
    return result;
}
//# sourceMappingURL=postCreateAttribut.js.map