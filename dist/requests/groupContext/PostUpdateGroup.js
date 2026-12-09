"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.postUpdateGroup = postUpdateGroup;
const spinalAPI_1 = require("../../spinalAPI");
async function postUpdateGroup(buildingId, contextId, categoryId, groupId, params) {
    try {
        const spinalApi = spinalAPI_1.SpinalAPI.getInstance();
        const url = spinalApi.createUrlWithPlatformId(buildingId, `api/v1/groupContext/${contextId}/category/${categoryId}/group/${groupId}/update`);
        const body = {
            newNameGroup: params.newNameGroup,
            newNameColor: params.newNameColor,
        };
        const response = await spinalApi.put(url, body);
        return response.data;
    }
    catch (error) {
        throw error;
    }
}
//# sourceMappingURL=PostUpdateGroup.js.map