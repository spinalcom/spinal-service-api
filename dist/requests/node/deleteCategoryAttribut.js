"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.deleteCategoryAttribut = deleteCategoryAttribut;
const spinalAPI_1 = require("../../spinalAPI"); // chemin relatif à src/requests/building
async function deleteCategoryAttribut(buildingId, referenceId, cateId) {
    const spinalAPI = spinalAPI_1.SpinalAPI.getInstance();
    const url = spinalAPI.createUrlWithPlatformId(buildingId, `api/v1/node/${referenceId}/category/${cateId}/delete/`);
    const res = await spinalAPI.delete(url);
    console.log(res);
    return res;
}
//# sourceMappingURL=deleteCategoryAttribut.js.map