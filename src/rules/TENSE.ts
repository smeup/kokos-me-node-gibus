

import { functions } from "./libGibus/functions";
import { manageGtechBom } from "./libGibus/bom/bomLib";
import { calcParObjTense } from "./libGibus/products/tenseLib";
import { tenseClass } from "./libGibus/products/class4tense";


const TENSE = async (data: any) => {

  let bomVersion: string = '001';

  let filterVariables: any = (await import("./libGibus/functionVariables")).niente;

  data = await functions.asyncInitDataObj(data, filterVariables, '');

  data['XCFAL'] = '0001'; //per i semilavorati 008 usiamo la transcodifica 0001 su CXCONF0F

  await manageGtechBom(data, bomVersion, calcParObjTense, tenseClass);

  return await functions.asyncFinalDataObj(data);
};

export { TENSE };