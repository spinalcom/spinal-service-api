import { SpinalAPI } from "../../spinalAPI"; 


export async function putChangeProcessTicket(buildingId: string,ticketId: string, processId: number): Promise<any> {

    try {
        const spinalApi = SpinalAPI.getInstance();
            const url = spinalApi.createUrlWithPlatformId(buildingId, `api/v1/ticket/${ticketId}/change_process`);
            const response = await spinalApi.put(url, {processDynamicId: processId});
            return response;
    } catch (error) {
        throw error;
    }
}

