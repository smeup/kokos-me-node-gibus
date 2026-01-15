

import { functions } from "./libGibus/functions";
import { SETCOLSTR } from "./SETCOLSTR";



export const REG0013976 = async (data: any) => {

    let filterVariables: any = (await import("./libGibus/functionVariables")).niente;

    data = await functions.asyncInitDataObj(data, filterVariables, '');
    var pezzi;

    let SPORGENZA = 0, N_BRACCI;

    if (SPORGENZA >= 300)
        pezzi = N_BRACCI;
    else
        pezzi = 0;

    data['*CF'] = pezzi;
    data['*CON-A'] = await SETCOLSTR(data, true);

    return await functions.asyncFinalDataObj(data);
};
