

import { functions } from "./libGibus/functions";

export const REG0013655 = async (data: any) => {

    let filterVariables: any = (await import("./libGibus/functionVariables")).niente;

    data = await functions.asyncInitDataObj(data, filterVariables, '');

    data['*CF'] = 0;
    if(data['FS_FAM2_ADDF'] == 'SI') data['*CF'] = 1;

    return await functions.asyncFinalDataObj(data);
};
