"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.postUpdateAttribut = postUpdateAttribut;
const spinalAPI_1 = require("../../spinalAPI"); // chemin relatif à src/requests/building
async function postUpdateAttribut(buildingId, referenceId, cateId, name, item) {
    const spinalAPI = spinalAPI_1.SpinalAPI.getInstance();
    const url = spinalAPI.createUrlWithPlatformId(buildingId, `api/v1/node/${referenceId}/category/${cateId}/attribut/${name}/update`);
    const res = await spinalAPI.put(url, item);
    console.log(res);
    return res;
}
//# sourceMappingURL=postUpdateAttribut.js.map