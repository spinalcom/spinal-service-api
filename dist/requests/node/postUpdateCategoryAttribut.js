"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.postUpdateCategoryAttribut = postUpdateCategoryAttribut;
const spinalAPI_1 = require("../../spinalAPI"); // chemin relatif à src/requests/building
async function postUpdateCategoryAttribut(buildingId, referenceId, cateId, item) {
    const spinalAPI = spinalAPI_1.SpinalAPI.getInstance();
    const url = spinalAPI.createUrlWithPlatformId(buildingId, `api/v1/node/${referenceId}/categoryById/${cateId}/update`);
    const res = await spinalAPI.put(url, item);
    console.log(res);
    return res;
}
//# sourceMappingURL=postUpdateCategoryAttribut.js.map