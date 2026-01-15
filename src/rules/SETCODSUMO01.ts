

import { functions } from "./libGibus/functions";
import { getInfoMot } from "./getInfoMot";


export const SETCODSUMO01 = async (data: any, finalize = true) => {

    let filterVariables: any = (await import("./libGibus/functionVariables")).niente;

    if (finalize) data = await functions.asyncInitDataObj(data, filterVariables, '');

    let prodMotore = (await getInfoMot(data)).prodMotore;
    if (prodMotore === 'CHERUBINI') data['*CM'] = '210143';
    if (prodMotore === 'SOMFY') data['*CM'] = '210145';

    let retObj = data;
    if (finalize) {
        retObj = await functions.asyncFinalDataObj(data)
    }

    return retObj;
};
