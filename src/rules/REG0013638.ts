

import { functions } from "./libGibus/functions";

export const REG0013638 = async (data: any) => {

    let filterVariables: any = (await import("./libGibus/functionVariables")).niente;

    data = await functions.asyncInitDataObj(data, filterVariables, '');

    data['*CF'] = 0;
    if (data['§ATTACCO'] == '02') {
        data['*CF'] = 1;
        data['*CON-A'] = data.get('§VERN_1_COM')
    };

    return await functions.asyncFinalDataObj(data);
};
