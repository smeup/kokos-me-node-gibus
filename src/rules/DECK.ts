import { _isMessageFieldWithRole } from "@langchain/core/messages";
import { Rule } from "../types/general";
import { functions } from "./libGibus/functions";
import { manageGtechBom } from "./libGibus/bom/bomLib";
import {version} from "./libGibus/products/class4DECK";

//queste righe non funzionano più
//import { pedanaClass } from "./libGibus/products/class4DECK";
//import { calcParObjPedana } from "./libGibus/products/deckLib";


const DECK: Rule = async (linkData) => {

    let kokosVersion: string = '001';
    let filterVariables: any = (await import("./libGibus/functionVariables")).niente;
    let pedanaClass = (await import("./libGibus/products/class4DECK")).pedanaClass;
    let calcParObjPedana = (await import("./libGibus/products/deckLib")).calcParObjPedana;
    let gtechVersion : string = version;
    linkData = await functions.asyncInitDataObj(linkData, filterVariables, '');

    linkData['XCFAL'] = '0001'; //per i semilavorati 008 usiamo la transcodifica 0001 su CXCONF0F

    let bomVersion = kokosVersion + "|" + gtechVersion;

    await manageGtechBom(linkData, bomVersion, calcParObjPedana, pedanaClass);

    return await functions.asyncFinalDataObj(linkData);
};

export { DECK };


