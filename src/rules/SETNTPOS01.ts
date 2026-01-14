import { _isMessageFieldWithRole } from "@langchain/core/messages";
import { Rule } from "../types/general";
import { functions } from "./libGibus/functions";
import { connection01 } from "./libGibus/connections";

export const SETNTPOS01: Rule = async (data) => {

    let filterVariables: any = (await import("./libGibus/functionVariables")).niente;

    data = await functions.asyncInitDataObj(data, filterVariables, '');
    let connection = connection01();
    let originalVal = await functions.getOriginalVal(connection, data.XCONFI);

    if (originalVal) data['*NTC'] = originalVal.substring(15, 30);

    if(data.IDX_ACC){
        let stringToAdd = " (" +  data.IDX_ACC + ")";
        data['*NTC'] += stringToAdd; 
    } 


    return await functions.asyncFinalDataObj(data);
};