"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.postCreateCategory = postCreateCategory;
const spinalAPI_1 = require("../../spinalAPI"); // chemin relatif à src/requests/building
async function postCreateCategory(buildingId, referenceId, categoryName) {
    const spinalAPI = spinalAPI_1.SpinalAPI.getInstance();
    const url = spinalAPI.createUrlWithPlatformId(buildingId, `/api/v1/node/${referenceId}/category/create`);
    const result = await spinalAPI.post(url, { categoryName: categoryName });
    return result;
}
//# sourceMappingURL=postCreateCategory.js.map