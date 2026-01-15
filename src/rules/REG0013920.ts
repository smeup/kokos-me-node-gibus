

import { functions } from "./libGibus/functions";

export const REG0013920 = async (data: any) => {

  let filterVariables: any = (await import("./libGibus/functionVariables")).niente;

  data = await functions.asyncInitDataObj(data, filterVariables, '');
  
  var pezzi = 0;

  let N_BRACCI = 0;

  pezzi=N_BRACCI*2;

data['*CF'] = pezzi;

  return await functions.asyncFinalDataObj(data);
};
