

import { functions } from "./libGibus/functions";

export const REG0013959 = async (data: any) => {

  let filterVariables: any = (await import("./libGibus/functionVariables")).niente;

  data = await functions.asyncInitDataObj(data, filterVariables, '');

  var pezzi;
  
  let TETTUCCIO, TIPO_TETTUCCIO;

  if(TETTUCCIO=='Yes'&& TIPO_TETTUCCIO=='Extruded')
    pezzi=1;
    else
    pezzi=0;

  data['*CF'] = pezzi;

  return await functions.asyncFinalDataObj(data);
};
