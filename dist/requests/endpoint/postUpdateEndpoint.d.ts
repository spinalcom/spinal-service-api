import type { AxiosResponse } from "axios";
export type EndpointUpdateType = "currentValue" | "controlValue";
export interface IEndpointUpdateBody {
    newValue: number | string | boolean;
}
export declare function putUpdateEndpoint(buildingId: string, endpointId: number, updateType: EndpointUpdateType, body: IEndpointUpdateBody): Promise<AxiosResponse<any>>;
