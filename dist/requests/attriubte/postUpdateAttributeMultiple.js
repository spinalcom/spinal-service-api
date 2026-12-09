"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.postUpdateAttributeMultiple = postUpdateAttributeMultiple;
const spinalAPI_1 = require("../../spinalAPI");
async function postUpdateAttributeMultiple(buildingId = "", body) {
    try {
        const spinalAPI = spinalAPI_1.SpinalAPI.getInstance();
        const url = spinalAPI.createUrlWithPlatformId(buildingId, `/api/v1/node/attribute/update_multiple`);
        const response = await spinalAPI.post(url, body);
        return response.data;
    }
    catch (error) {
        throw error;
    }
}
//# sourceMappingURL=postUpdateAttributeMultiple.js.map