"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.addRooms = addRooms;
const spinalAPI_1 = require("../../spinalAPI");
async function addRooms(buildingId, contextId, categoryId, groupId, dynamicIds) {
    try {
        const api = spinalAPI_1.SpinalAPI.getInstance();
        const url = api.createUrlWithPlatformId(buildingId, `/api/v1/roomsGroup/${contextId}/category/${categoryId}/group/${groupId}/addRooms`);
        const response = await api.post(url, dynamicIds);
        return response.data;
    }
    catch (error) {
        throw error;
    }
}
//# sourceMappingURL=AddRooms.js.map