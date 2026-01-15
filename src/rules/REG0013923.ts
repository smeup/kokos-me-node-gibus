

import { functions } from "./libGibus/functions";
import { SETCOLSTR } from "./SETCOLSTR";

export const REG0013923 = async (data: any) => {

  let filterVariables: any = (await import("./libGibus/functionVariables")).niente;

  data = await functions.asyncInitDataObj(data, filterVariables, '');
  
var pezzi, taglio;

let TAGLIO_RULLO_VOLANT = 0, VOLANT;

  if(TAGLIO_RULLO_VOLANT>590 && VOLANT=='Yes')
    pezzi=1;
    else
    pezzi=0;
    
    taglio=40;

data['*CON-A'] = await SETCOLSTR(data, true);

    data['*CF'] = pezzi;
    data['*CON-B'] = taglio;

  return await functions.asyncFinalDataObj(data);
};
