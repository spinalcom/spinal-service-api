"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.getEquipmentPosition = getEquipmentPosition;
const spinalAPI_1 = require("../../spinalAPI");
async function getEquipmentPosition(buildingId, dynamicId) {
    try {
        const spinalApi = spinalAPI_1.SpinalAPI.getInstance();
        const url = spinalApi.createUrlWithPlatformId(buildingId, `api/v1/equipment/${dynamicId}/get_position`);
        const res = await spinalApi.get(url);
        return res.data;
    }
    catch (error) {
        throw error;
    }
}
//# sourceMappingURL=getEquipmentPosition.js.map