"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.apiGet = apiGet;
exports.apiPost = apiPost;
exports.withPlatform = withPlatform;
const spinalAPI_1 = require("../../spinalAPI");
async function apiGet(url) {
    const api = spinalAPI_1.SpinalAPI.getInstance();
    const res = await api.get(url);
    return res.data;
}
async function apiPost(url, body) {
    const api = spinalAPI_1.SpinalAPI.getInstance();
    const res = await api.post(url, body);
    return res.data;
}
function withPlatform(buildingId, route) {
    const api = spinalAPI_1.SpinalAPI.getInstance();
    return api.createUrlWithPlatformId(buildingId, route);
}
//# sourceMappingURL=http.js.map