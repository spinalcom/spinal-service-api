"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.getCategoriesList = getCategoriesList;
const spinalAPI_1 = require("../../spinalAPI"); // chemin relatif à src/requests/building
async function getCategoriesList(buildingId, referenceId) {
    const spinalAPI = spinalAPI_1.SpinalAPI.getInstance();
    const url = spinalAPI.createUrlWithPlatformId(buildingId, `/api/v1/node/${referenceId}/categoriesList`);
    const result = await spinalAPI.get(url);
    return result.data;
}
//# sourceMappingURL=getCategoriesList.js.map