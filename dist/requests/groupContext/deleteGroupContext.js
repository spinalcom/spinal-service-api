"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.deleteGroupContext = deleteGroupContext;
const spinalAPI_1 = require("../../spinalAPI");
async function deleteGroupContext(buildingId, id) {
    try {
        const spinalApi = spinalAPI_1.SpinalAPI.getInstance();
        const url = spinalApi.createUrlWithPlatformId(buildingId, `api/v1/groupContext/${id}/delete`);
        const response = await spinalApi.delete(url);
        return response.data;
    }
    catch (error) {
        throw error;
    }
}
//# sourceMappingURL=deleteGroupContext.js.map