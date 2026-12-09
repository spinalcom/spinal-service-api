"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.postRoomInventory = postRoomInventory;
const spinalAPI_1 = require("../../spinalAPI"); // chemin relatif à src/requests/building
async function postRoomInventory(buildingId, id, body, options) {
    const spinalAPI = spinalAPI_1.SpinalAPI.getInstance();
    const url = spinalAPI.createUrlWithPlatformId(buildingId, `/api/v1/room/${id}/inventory`);
    const params = new URLSearchParams();
    if (options.includePosition !== undefined)
        params.append("includePosition", String(options.includePosition));
    if (options.includeUnassignedItems !== undefined)
        params.append("includeUnassignedItems", String(options.includeUnassignedItems));
    if (options.onlyDynamicId !== undefined)
        params.append("onlyDynamicId", String(options.onlyDynamicId));
    try {
        const response = await spinalAPI.post(`${url}?${params.toString()}`, body);
        return response.data;
    }
    catch (error) {
        console.error("Erreur lors de la récupération de l’inventaire du room:", error);
        throw error;
    }
}
//# sourceMappingURL=postRoomInventory.js.map