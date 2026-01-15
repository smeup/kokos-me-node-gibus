

import { functions } from "./libGibus/functions";
import { SETCOLSTR } from "./SETCOLSTR";

export const REG0013941 = async (data: any) => {

  let filterVariables: any = (await import("./libGibus/functionVariables")).niente;

  data = await functions.asyncInitDataObj(data, filterVariables, '');

  var pezzi, taglio;

  var tmp=0;
var tmp1=0;

let VOLANT, N_BRACCI;

if(VOLANT=='Yes')
pezzi=N_BRACCI;
else
pezzi=0;

  data['*CF'] = pezzi;
  data['*CON-A'] = await SETCOLSTR(data, true);
  data['*CON-B'] = taglio;

  return await functions.asyncFinalDataObj(data);
};
