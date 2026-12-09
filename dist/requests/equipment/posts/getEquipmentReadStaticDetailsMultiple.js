"use strict";
/**
 * @packageDocumentation
 * @module Requests-Equipment-Post-ReadStaticDetailsMultiple
 *
 */
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.getEquipmentReadStaticDetailsMultiple = getEquipmentReadStaticDetailsMultiple;
const lodash_chunk_1 = __importDefault(require("lodash.chunk"));
const spinalAPI_1 = require("../../../spinalAPI"); // chemin relatif à src/requests/building
async function getEquipmentReadStaticDetailsMultiple(buildingId, dynamicIds, size = 200) {
    const spinalAPI = spinalAPI_1.SpinalAPI.getInstance();
    const url = spinalAPI.createUrlWithPlatformId(buildingId, "/api/v1/equipment/read_static_details_multiple");
    try {
        const chunckedIds = (0, lodash_chunk_1.default)(dynamicIds, size);
        let results = [];
        for (const currentChunk of chunckedIds) {
            const response = await spinalAPI.post(url, currentChunk);
            results = results.concat(response.data);
        }
        return results;
    }
    catch (error) {
        throw error;
    }
}
//# sourceMappingURL=getEquipmentReadStaticDetailsMultiple.js.map