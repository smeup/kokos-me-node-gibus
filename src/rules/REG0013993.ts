

import { functions } from "./libGibus/functions";
import { getColStr } from "./getColStr";

export const REG0013993 = async (data: any) => {

    let filterVariables: any = (await import("./libGibus/functionVariables")).niente;

    data = await functions.asyncInitDataObj(data, filterVariables, '');

   let DISTANZIATORE_6 = 0;

    //RULLO DIVISO IN DUE - CORTO -
  
    var pezzi = 0;

    pezzi=DISTANZIATORE_6;  

    data['*CF'] = pezzi;
    data['*CON-A'] = await getColStr(data);

    return await functions.asyncFinalDataObj(data);
};
