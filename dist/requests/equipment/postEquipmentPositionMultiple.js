"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.postEquipmentPositionMultiple = postEquipmentPositionMultiple;
const spinalAPI_1 = require("../../spinalAPI"); // chemin relatif à src/requests/building
async function postEquipmentPositionMultiple(buildingId, dynamicIds) {
    const spinalAPI = spinalAPI_1.SpinalAPI.getInstance();
    const url = spinalAPI.createUrlWithPlatformId(buildingId, "api/v1/equipment/get_position_multiple");
    try {
        const response = await spinalAPI.post(url, dynamicIds);
        return response.data;
    }
    catch (error) {
        console.error("Erreur lors de la récupération des positions :", error);
        throw error;
    }
}
//# sourceMappingURL=postEquipmentPositionMultiple.js.map