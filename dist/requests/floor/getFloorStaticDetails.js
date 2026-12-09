"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.getFloorStaticDetails = getFloorStaticDetails;
const spinalAPI_1 = require("../../spinalAPI");
async function getFloorStaticDetails(buildingId, floorId) {
    try {
        const spinalApi = spinalAPI_1.SpinalAPI.getInstance();
        const url = spinalApi.createUrlWithPlatformId(buildingId, `/api/v1/floor/${floorId}/read_static_details`);
        const response = await spinalApi.get(url);
        return response.data;
    }
    catch (error) {
        throw new Error(`Failed to get floor static details: ${error}`);
    }
}
//# sourceMappingURL=getFloorStaticDetails.js.map