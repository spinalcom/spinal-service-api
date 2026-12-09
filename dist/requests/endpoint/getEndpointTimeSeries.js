"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.getEndpointTimeSeries = getEndpointTimeSeries;
const spinalAPI_1 = require("../../spinalAPI");
async function getEndpointTimeSeries(endpointId, begin, end, options = {}) {
    const spinalAPI = spinalAPI_1.SpinalAPI.getInstance();
    const params = new URLSearchParams();
    if (options.valueAtBegin !== undefined)
        params.append("valueAtBegin", String(options.valueAtBegin));
    if (options.aggregation !== undefined)
        params.append("aggregation", options.aggregation);
    if (options.bucket !== undefined)
        params.append("bucket", options.bucket);
    const query = params.toString() ? `?${params.toString()}` : "";
    const path = `api/v1/endpoint/${endpointId}/timeSeries/read/${encodeURIComponent(begin)}/${encodeURIComponent(end)}${query}`;
    const url = spinalAPI.createUrlWithPlatformId(endpointId, path);
    const result = await spinalAPI.get(url);
    return result.data;
}
//# sourceMappingURL=getEndpointTimeSeries.js.map