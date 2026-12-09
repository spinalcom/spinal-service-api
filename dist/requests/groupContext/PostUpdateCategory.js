"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.postUpdateCategory = postUpdateCategory;
const spinalAPI_1 = require("../../spinalAPI");
async function postUpdateCategory(buildingId, contextId, categoryId, params) {
    try {
        const spinalApi = spinalAPI_1.SpinalAPI.getInstance();
        const url = spinalApi.createUrlWithPlatformId(buildingId, `api/v1/groupContext/${contextId}/category/${categoryId}/update`);
        const body = {
            newNameCategory: params.newNameCategory,
            newNameIcon: params.newNameIcon,
        };
        const response = await spinalApi.put(url, body);
        return response.data;
    }
    catch (error) {
        throw error;
    }
}
//# sourceMappingURL=PostUpdateCategory.js.map