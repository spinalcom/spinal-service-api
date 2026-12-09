"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.getAnalyseTriggerTypes = void 0;
exports.getAnalysisTriggerTypes = getAnalysisTriggerTypes;
const spinalAPI_1 = require("../../spinalAPI");
async function getAnalysisTriggerTypes(buildingId) {
    const spinalAPI = spinalAPI_1.SpinalAPI.getInstance();
    const url = spinalAPI.createUrlWithPlatformId(buildingId, '/api/v1/analysis/triggerTypes');
    try {
        const result = await spinalAPI.get(url);
        return result.data;
    }
    catch (error) {
        console.error('Erreur lors de la récupération des types de déclencheurs:', error);
        throw error;
    }
}
exports.getAnalyseTriggerTypes = getAnalysisTriggerTypes;
//# sourceMappingURL=getAnalysisTriggerTypes.js.map