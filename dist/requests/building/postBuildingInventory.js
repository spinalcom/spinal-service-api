"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.postBuildingInventory = postBuildingInventory;
const spinalAPI_1 = require("../../spinalAPI"); // chemin relatif à src/requests/building
async function postBuildingInventory(body, options) {
    const spinalAPI = spinalAPI_1.SpinalAPI.getInstance();
    const buildingId = sessionStorage.getItem("idBuilding") || '';
    const url = spinalAPI.createUrlWithPlatformId(buildingId, `/api/v1/building/inventory`);
    const params = new URLSearchParams();
    if (options.includePosition !== undefined)
        params.append("includePosition", String(options.includePosition));
    if (options.includeArea !== undefined)
        params.append("includeArea", String(options.includeArea));
    if (options.includeUnassignedItems !== undefined)
        params.append("includeUnassignedItems", String(options.includeUnassignedItems));
    if (options.onlyDynamicId !== undefined)
        params.append("onlyDynamicId", String(options.onlyDynamicId));
    if (options.onlyCounts !== undefined)
        params.append("onlyCounts", String(options.onlyCounts));
    try {
        const response = await spinalAPI.post(`${url}?${params.toString()}`, body);
        return response.data;
    }
    catch (error) {
        console.error("Erreur lors de la récupération de l’inventaire du Building:", error);
        throw error;
    }
}
//# sourceMappingURL=postBuildingInventory.js.map