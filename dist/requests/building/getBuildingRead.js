"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.getBuildingRead = getBuildingRead;
const spinalAPI_1 = require("../../spinalAPI"); // chemin relatif à src/requests/building
async function getBuildingRead(buildingId) {
    const api = spinalAPI_1.SpinalAPI.getInstance();
    const url = api.createUrlWithPlatformId(buildingId, "api/v1/building/read");
    const res = await api.get(url);
    return res.data;
}
//# sourceMappingURL=getBuildingRead.js.map