"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.postAttributListMultiple = postAttributListMultiple;
const spinalAPI_1 = require("../../spinalAPI"); // chemin relatif à src/requests/building
async function postAttributListMultiple(buildingId, referenceIds) {
    const spinalAPI = spinalAPI_1.SpinalAPI.getInstance();
    const url = spinalAPI.createUrlWithPlatformId(buildingId, '/api/v1/node/attribute_list_multiple');
    try {
        const response = await spinalAPI.post(url, referenceIds);
        return response.data;
    }
    catch (error) {
        console.error('Erreur lors de la récupération des objets de référence:', error);
        throw error;
    }
}
//# sourceMappingURL=postAttributListMultiple.js.map