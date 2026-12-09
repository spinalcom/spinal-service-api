"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.postNodeParentsMultiple = postNodeParentsMultiple;
const spinalAPI_1 = require("../../spinalAPI"); // chemin relatif à src/requests/building
async function postNodeParentsMultiple(buildingId, body) {
    try {
        const spinalAPI = spinalAPI_1.SpinalAPI.getInstance();
        const url = spinalAPI.createUrlWithPlatformId(buildingId, `api/v1/node/parents_multiple`);
        const response = await spinalAPI.post(url, body);
        return response.data;
    }
    catch (error) {
        throw error;
    }
}
//# sourceMappingURL=postNodeParentsMultiple.js.map