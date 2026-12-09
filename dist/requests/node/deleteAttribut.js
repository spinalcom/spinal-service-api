"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.deleteAttribut = deleteAttribut;
const spinalAPI_1 = require("../../spinalAPI"); // chemin relatif à src/requests/building
async function deleteAttribut(buildingId, referenceId, cateId, name) {
    const spinalAPI = spinalAPI_1.SpinalAPI.getInstance();
    const url = spinalAPI.createUrlWithPlatformId(buildingId, `api/v1/node/${referenceId}/category/${cateId}/attribut/${name}/delete`);
    const res = await spinalAPI.delete(url);
    return res;
}
//# sourceMappingURL=deleteAttribut.js.map