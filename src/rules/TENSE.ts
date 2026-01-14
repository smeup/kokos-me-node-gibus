import { _isMessageFieldWithRole } from "@langchain/core/messages";
import { Rule } from "../types/general";
import { functions } from "./libGibus/functions";
import { manageGtechBom } from "./libGibus/bom/bomLib";
import { calcParObjTense } from "./libGibus/products/tenseLib";
import { tenseClass } from "./libGibus/products/class4tense";


const TENSE: Rule = async (linkData) => {

  let bomVersion: string = '001';

  let filterVariables: any = (await import("./libGibus/functionVariables")).niente;

  linkData = await functions.asyncInitDataObj(linkData, filterVariables, '');

  linkData['XCFAL'] = '0001'; //per i semilavorati 008 usiamo la transcodifica 0001 su CXCONF0F

  await manageGtechBom(linkData, bomVersion, calcParObjTense, tenseClass);

  return await functions.asyncFinalDataObj(linkData);
};

export { TENSE };