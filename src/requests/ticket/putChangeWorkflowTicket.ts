import { SpinalAPI } from "../../spinalAPI";


export async function putChangeWorkflowTicket(buildingId: string, ticketId: string, workflowId: number, processId: number): Promise<any> {
    try {
        const spinalApi = SpinalAPI.getInstance();
        const url = spinalApi.createUrlWithPlatformId(buildingId, `api/v1/ticket/${ticketId}/change_workflow`);
        const response = await spinalApi.put(url, {workflowDynamicId: workflowId, processDynamicId: processId});
        return response;
    } catch (error) {
        throw error;
    }
}