"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.postUploadFile = postUploadFile;
const spinalAPI_1 = require("../../spinalAPI"); // chemin relatif à src/requests/building
async function postUploadFile(buildingId, refrenceId, file) {
    const spinalAPI = spinalAPI_1.SpinalAPI.getInstance();
    const url = spinalAPI.createUrlWithPlatformId(buildingId, `api/v1/node/${refrenceId}/upload_file`);
    const res = await spinalAPI.post(url, file);
    return res.data;
}
//# sourceMappingURL=postUploadFile.js.map