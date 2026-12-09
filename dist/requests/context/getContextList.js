"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.getContextList = getContextList;
const spinalAPI_1 = require("../../spinalAPI"); // chemin relatif à src/requests/building
async function getContextList(buildingId) {
    const spinalAPI = spinalAPI_1.SpinalAPI.getInstance();
    const url = spinalAPI.createUrlWithPlatformId(buildingId, '/api/v1/context/list');
    try {
        let result = await spinalAPI.get(url); // Envoyer le tableau d'identifiants
        return result.data;
    }
    catch (error) {
        console.error('Erreur lors de la récupération des positions des pièces:', error);
        throw error;
    }
}
//# sourceMappingURL=getContextList.js.map