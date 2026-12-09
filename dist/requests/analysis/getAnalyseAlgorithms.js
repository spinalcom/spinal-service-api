"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.getAnalyseAlgorithms = void 0;
exports.getAnalysisAlgorithms = getAnalysisAlgorithms;
const spinalAPI_1 = require("../../spinalAPI"); // chemin relatif à src/requests/building
async function getAnalysisAlgorithms(buildingId) {
    const spinalAPI = spinalAPI_1.SpinalAPI.getInstance();
    const url = spinalAPI.createUrlWithPlatformId(buildingId, '/api/v1/analysis/algorithms');
    try {
        let result = await spinalAPI.get(url); // Envoyer le tableau d'identifiants
        return result.data;
    }
    catch (error) {
        console.error('Erreur lors de la récupération des positions des pièces:', error);
        throw error;
    }
}
exports.getAnalyseAlgorithms = getAnalysisAlgorithms;
//# sourceMappingURL=getAnalyseAlgorithms.js.map