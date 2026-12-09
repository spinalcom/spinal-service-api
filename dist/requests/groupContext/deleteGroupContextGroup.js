"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.deleteGroupContextGroup = deleteGroupContextGroup;
const spinalAPI_1 = require("../../spinalAPI");
async function deleteGroupContextGroup(buildingId, contextId, categoryId, groupId) {
    try {
        const spinalApi = spinalAPI_1.SpinalAPI.getInstance();
        const url = spinalApi.createUrlWithPlatformId(buildingId, `api/v1/groupContext/${contextId}/category/${categoryId}/group/${groupId}/delete`);
        const response = await spinalApi.delete(url);
        return response.data;
    }
    catch (error) {
        throw error;
    }
}
//# sourceMappingURL=deleteGroupContextGroup.js.map