"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.postTimeSeriesReadMultiple = postTimeSeriesReadMultiple;
const spinalAPI_1 = require("../../spinalAPI");
async function postTimeSeriesReadMultiple(buildingId, endpointIds, start, end, options = {}) {
    const spinalAPI = spinalAPI_1.SpinalAPI.getInstance();
    const params = new URLSearchParams();
    if (options.valueAtBegin !== undefined)
        params.append("valueAtBegin", String(options.valueAtBegin));
    if (options.aggregation !== undefined)
        params.append("aggregation", options.aggregation);
    if (options.bucket !== undefined)
        params.append("bucket", options.bucket);
    const query = params.toString() ? `?${params.toString()}` : "";
    const url = spinalAPI.createUrlWithPlatformId(buildingId, `api/v1/endpoint/timeSeries/read_multiple/${encodeURIComponent(start)}/${encodeURIComponent(end)}${query}`);
    const response = await spinalAPI.post(url, endpointIds);
    return response.data;
}
//# sourceMappingURL=postTimeSeriesReadMultiple.js.map