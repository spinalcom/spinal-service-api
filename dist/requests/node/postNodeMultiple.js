"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.postNodeMultiple = postNodeMultiple;
const spinalAPI_1 = require("../../spinalAPI");
async function postNodeMultiple(buildingId, nodeIds, options = {}) {
    const spinalAPI = spinalAPI_1.SpinalAPI.getInstance();
    const params = new URLSearchParams();
    if (options.includeChildrenRelations !== undefined) {
        params.append("includeChildrenRelations", String(options.includeChildrenRelations));
    }
    if (options.includeParentRelations !== undefined) {
        params.append("includeParentRelations", String(options.includeParentRelations));
    }
    const query = params.toString() ? `?${params.toString()}` : "";
    const url = spinalAPI.createUrlWithPlatformId(buildingId, `api/v1/node/read_multiple${query}`);
    const response = await spinalAPI.post(url, nodeIds);
    return response.data;
}
//# sourceMappingURL=postNodeMultiple.js.map