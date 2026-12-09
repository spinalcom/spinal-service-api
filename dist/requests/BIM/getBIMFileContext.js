"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.getBIMFileContext = getBIMFileContext;
const spinalAPI_1 = require("../../spinalAPI"); // chemin relatif à src/requests/building
let bimFiles;
async function getBIMFileContext(platformId) {
    if (bimFiles)
        return bimFiles;
    const spinalAPI = spinalAPI_1.SpinalAPI.getInstance();
    const url = spinalAPI.createUrlWithPlatformId(platformId, 'api/v1/BIM/BIMFileContext/list');
    let result = await spinalAPI.get(url);
    bimFiles = result.data;
    return result.data;
}
//# sourceMappingURL=getBIMFileContext.js.map