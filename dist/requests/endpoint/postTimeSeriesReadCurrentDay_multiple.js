"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.postTimeSeriesReadCurrentDayMultiple = void 0;
const spinalAPI_1 = require("../../spinalAPI");
const postTimeSeriesReadCurrentDayMultiple = async (buildingId, endpoints) => {
    try {
        const spinalAPI = spinalAPI_1.SpinalAPI.getInstance();
        const url = spinalAPI.createUrlWithPlatformId(buildingId, 'api/v1/endpoint/timeSeries/readCurrentDay_multiple');
        const result = await spinalAPI.post(url, endpoints);
        return result.data;
    }
    catch (error) {
        console.error(error);
        throw error;
    }
};
exports.postTimeSeriesReadCurrentDayMultiple = postTimeSeriesReadCurrentDayMultiple;
//# sourceMappingURL=postTimeSeriesReadCurrentDay_multiple.js.map