"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.postUnassignItems = postUnassignItems;
const spinalAPI_1 = require("../../spinalAPI");
async function postUnassignItems(buildingId, contextId, categoryId, groupId, dynamicIds) {
    try {
        const spinalApi = spinalAPI_1.SpinalAPI.getInstance();
        const url = spinalApi.createUrlWithPlatformId(buildingId, `api/v1/groupContext/${contextId}/category/${categoryId}/group/${groupId}/unassign_items`);
        const response = await spinalApi.post(url, dynamicIds);
        return response.data;
    }
    catch (error) {
        throw error;
    }
}
//# sourceMappingURL=PostUnassignItems.js.map