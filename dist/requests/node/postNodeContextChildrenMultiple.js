"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.postNodeContextChildrenMultiple = postNodeContextChildrenMultiple;
const spinalAPI_1 = require("../../spinalAPI"); // chemin relatif à src/requests/building
async function postNodeContextChildrenMultiple(buildingId, contextId, body) {
    try {
        const spinalAPI = spinalAPI_1.SpinalAPI.getInstance();
        const url = spinalAPI.createUrlWithPlatformId(buildingId, `api/v1/context/${contextId}/node/children_multiple`);
        const response = await spinalAPI.post(url, body);
        return response.data;
    }
    catch (error) {
        throw new Error(`Failed to post node context children multiple: ${error}`);
    }
}
//# sourceMappingURL=postNodeContextChildrenMultiple.js.map