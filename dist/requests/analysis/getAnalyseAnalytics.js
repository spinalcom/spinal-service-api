"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.getAnalysisAnalytics = void 0;
exports.getAnalyseAnalytics = getAnalyseAnalytics;
const getAnalytic_1 = require("./getAnalytic");
async function getAnalyseAnalytics(buildingId, analyticId) {
    return (0, getAnalytic_1.getAnalytic)(buildingId, analyticId);
}
exports.getAnalysisAnalytics = getAnalyseAnalytics;
//# sourceMappingURL=getAnalyseAnalytics.js.map