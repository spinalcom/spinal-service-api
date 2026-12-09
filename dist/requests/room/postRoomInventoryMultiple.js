"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.postRoomInventoryMultiple = postRoomInventoryMultiple;
const spinalAPI_1 = require("../../spinalAPI"); // chemin relatif à src/requests/building
async function postRoomInventoryMultiple(buildingId, referenceIds) {
    const spinalAPI = spinalAPI_1.SpinalAPI.getInstance();
    const url = spinalAPI.createUrlWithPlatformId(buildingId, '/api/v1/room/inventory_multiple');
    try {
        const response = await spinalAPI.post(url, referenceIds);
        return response.data;
    }
    catch (error) {
        console.error('Erreur lors de la récupération des objets de référence:', error);
        throw error;
    }
}
//# sourceMappingURL=postRoomInventoryMultiple.js.map