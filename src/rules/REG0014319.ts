import { _isMessageFieldWithRole } from "@langchain/core/messages";
import { Rule } from "../types/general";
import { functions } from "./libGibus/functions";
import { cleanData } from "./libGibus/functions/forSmeup";
import { dim } from "./libGibus/imballo/col_0103";


//regola dell'imballo fatta in test, quasi sicuramente va cancellata
//dato che l'ambiente di produzione avrà la sua numerazione
export const REG0014319: Rule = async (data) => {

    let filterVariables: any = (await import("./libGibus/functionVariables")).niente;
    cleanData(data);//SERVE la pulizia, così non serve mettere "§" davanti alle variabili di input

    data = await functions.asyncInitDataObj(data, filterVariables, '');

    data = {...data , ...dim()};


    return await functions.asyncFinalDataObj(data);
};
