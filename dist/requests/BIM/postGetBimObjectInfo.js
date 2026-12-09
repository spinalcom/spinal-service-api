"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.postGetBimObjectInfo = postGetBimObjectInfo;
const spinalAPI_1 = require("../../spinalAPI"); // chemin relatif à src/requests/building
async function postGetBimObjectInfo(buildingId, dbIds, bimFileId) {
    const spinalAPI = spinalAPI_1.SpinalAPI.getInstance();
    const body = [
        {
            bimFileId: bimFileId,
            dbIds: dbIds
        }
    ];
    const url = spinalAPI.createUrlWithPlatformId(buildingId, '/api/v1/BIM/getBimObjectsInfo');
    try {
        const response = await spinalAPI.post(url, body);
        return response.data;
    }
    catch (error) {
        console.error('Erreur lors de la récupération des objets de référence:', error);
        throw error;
    }
}
//# sourceMappingURL=postGetBimObjectInfo.js.map