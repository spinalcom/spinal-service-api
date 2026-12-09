"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.AddequipmentIngGroup = AddequipmentIngGroup;
const spinalAPI_1 = require("../../spinalAPI");
async function AddequipmentIngGroup(buildingId = "", contextId, categoryId, groupId, dynamicIds) {
    try {
        const spinalAPI = spinalAPI_1.SpinalAPI.getInstance();
        const url = spinalAPI.createUrlWithPlatformId(buildingId, `/api/v1/equipementsGroup/${contextId}/category/${categoryId}/group/${groupId}/addEquipements`);
        const body = dynamicIds;
        const response = await spinalAPI.post(url, body);
        return response.data;
    }
    catch (error) {
        throw error;
    }
}
//# sourceMappingURL=AddEquipmentInGroup.js.map