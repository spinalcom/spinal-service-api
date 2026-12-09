"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.getRelationParentNode = getRelationParentNode;
const spinalAPI_1 = require("../../spinalAPI");
async function getRelationParentNode(id) {
    const spinalAPI = spinalAPI_1.SpinalAPI.getInstance();
    const url = spinalAPI.createUrl(`api/v1/relation/${id}/parent_node`);
    const response = await spinalAPI.get(url);
    return response.data;
}
//# sourceMappingURL=getRelationParentNode.js.map