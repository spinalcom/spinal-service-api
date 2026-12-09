import type { AxiosResponse } from "axios";
import { SpinalAPI } from "../../spinalAPI"; // chemin relatif à src/requests/building

export async function deleteCategoryAttribut(buildingId: string, referenceId: number, cateId: number): Promise<AxiosResponse<any>> {
    const spinalAPI = SpinalAPI.getInstance();
    const url = spinalAPI.createUrlWithPlatformId(buildingId, `api/v1/node/${referenceId}/category/${cateId}/delete/`);
    const res = await spinalAPI.delete(url)
    console.log(res);
    return res;
}
