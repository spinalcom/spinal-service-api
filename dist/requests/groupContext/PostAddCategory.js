"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.postAddCategory = postAddCategory;
const spinalAPI_1 = require("../../spinalAPI");
async function postAddCategory(buildingId, contextId, categoryParam) {
    try {
        const spinalApi = spinalAPI_1.SpinalAPI.getInstance();
        const url = spinalApi.createUrlWithPlatformId(buildingId, `api/v1/groupContext/${contextId}/create_category`);
        const body = {
            categoryName: categoryParam.categoryName,
            categoryIcon: categoryParam.categoryIcon,
            categoryColor: categoryParam.categoryColor
        };
        const response = await spinalApi.post(url, body);
        return response.data;
    }
    catch (error) {
        throw error;
    }
}
//# sourceMappingURL=PostAddCategory.js.map