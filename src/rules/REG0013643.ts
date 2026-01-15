

import { functions } from "./libGibus/functions";

export const REG0013643 = async (data: any) => {

    let filterVariables: any = (await import("./libGibus/functionVariables")).niente;

    data = await functions.asyncInitDataObj(data, filterVariables, '');

    data['*CF'] = 0;
    if(data.get('§FS_CUSC_INOX') == 'SI') data['*CF'] = 4;

    return await functions.asyncFinalDataObj(data);
};
