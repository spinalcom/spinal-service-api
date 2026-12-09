"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.postNodeChildrenMultiple = postNodeChildrenMultiple;
const spinalAPI_1 = require("../../spinalAPI"); // chemin relatif à src/requests/building
async function postNodeChildrenMultiple(buildingId, body) {
    try {
        const spinalAPI = spinalAPI_1.SpinalAPI.getInstance();
        const url = spinalAPI.createUrlWithPlatformId(buildingId, `api/v1/node/children_multiple`);
        const response = await spinalAPI.post(url, body);
        return response.data;
    }
    catch (error) {
        throw error;
    }
}
//# sourceMappingURL=postNodeChildrenMultiple.js.map