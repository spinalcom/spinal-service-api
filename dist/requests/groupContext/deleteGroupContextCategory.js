"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.deleteGroupContextCategory = deleteGroupContextCategory;
const spinalAPI_1 = require("../../spinalAPI");
async function deleteGroupContextCategory(buildingId, contextId, categoryId) {
    try {
        const spinalApi = spinalAPI_1.SpinalAPI.getInstance();
        const url = spinalApi.createUrlWithPlatformId(buildingId, `api/v1/groupContext/${contextId}/category/${categoryId}/delete`);
        const response = await spinalApi.delete(url);
        return response.data;
    }
    catch (error) {
        throw error;
    }
}
//# sourceMappingURL=deleteGroupContextCategory.js.map