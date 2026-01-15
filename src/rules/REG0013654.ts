

import { functions } from "./libGibus/functions";

export const REG0013654 = async (data: any) => {

    let filterVariables: any = (await import("./libGibus/functionVariables")).niente;

    data = await functions.asyncInitDataObj(data, filterVariables, '');

    data['*CF'] = 1;
    if (data['§TI_FRO_T01'] == '02') data['*CF'] = 2;

    return await functions.asyncFinalDataObj(data);
};
