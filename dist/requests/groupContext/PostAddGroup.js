"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.postAddGroup = postAddGroup;
const spinalAPI_1 = require("../../spinalAPI");
async function postAddGroup(buildingId, contextId, categoryId, groupParam) {
    try {
        const spinalApi = spinalAPI_1.SpinalAPI.getInstance();
        const url = spinalApi.createUrlWithPlatformId(buildingId, `api/v1/groupContext/${contextId}/category/${categoryId}/create_group`);
        const body = {
            groupName: groupParam.groupName,
            groupIcon: groupParam.groupIcon,
            groupColor: groupParam.groupColor
        };
        const response = await spinalApi.post(url, body);
        return response.data;
    }
    catch (error) {
        throw error;
    }
}
//# sourceMappingURL=PostAddGroup.js.map