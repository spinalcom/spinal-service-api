"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.postNodeParentByRelation = postNodeParentByRelation;
const spinalAPI_1 = require("../../spinalAPI"); // chemin relatif à src/requests/building
async function postNodeParentByRelation(buildingId, dynamicId, relationName) {
    try {
        const spinalAPI = spinalAPI_1.SpinalAPI.getInstance();
        const body = [relationName];
        const url = spinalAPI.createUrlWithPlatformId(buildingId, `api/v1/node/${dynamicId}/parents`);
        const response = await spinalAPI.post(url, body);
        return response.data;
    }
    catch (error) {
        throw error;
    }
}
//# sourceMappingURL=postNodeParentByRelation.js.map