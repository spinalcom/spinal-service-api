"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.deleteFile = deleteFile;
const spinalAPI_1 = require("../../spinalAPI"); // chemin relatif à src/requests/building
async function deleteFile(buildingId, refrenceId, fileId) {
    const spinalAPI = spinalAPI_1.SpinalAPI.getInstance();
    const url = spinalAPI.createUrlWithPlatformId(buildingId, `api/v1/node/${refrenceId}/delete_file/${fileId}`);
    const res = await spinalAPI.delete(url);
    return res;
}
//# sourceMappingURL=deleteFile.js.map