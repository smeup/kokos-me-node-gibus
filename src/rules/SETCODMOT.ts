

import { functions } from "./libGibus/functions";
import { getInfoMot } from "./getInfoMot";


export const SETCODMOT = async (data: any, finalize = true) => {

    let filterVariables: any = (await import("./libGibus/functionVariables")).niente;

    if (finalize) data = await functions.asyncInitDataObj(data, filterVariables, '');

    data['*CM'] = (await getInfoMot(data)).codMotore;

    let retObj = data;
    if (finalize) {
        retObj = await functions.asyncFinalDataObj(data)
    }

    return retObj;
};
