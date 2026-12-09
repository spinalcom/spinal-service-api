"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.postAddRooms = postAddRooms;
const spinalAPI_1 = require("../../spinalAPI");
async function postAddRooms(buildingId, contextId, categoryId, groupId, dynamicIds) {
    try {
        const spinalAPI = spinalAPI_1.SpinalAPI.getInstance();
        const url = spinalAPI.createUrlWithPlatformId(buildingId, `/api/v1/roomsGroup/${contextId}/category/${categoryId}/group/${groupId}/addRooms`);
        const body = dynamicIds;
        const response = await spinalAPI.post(url, body);
        return response.data;
    }
    catch (error) {
        throw error;
    }
}
//# sourceMappingURL=postAddRooms.js.map