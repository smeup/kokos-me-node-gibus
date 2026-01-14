import { _isMessageFieldWithRole } from "@langchain/core/messages";
import { Rule } from "../types/general";
import { functions } from "./libGibus/functions";
import { calcNumGambe } from "./libGibus/functions/forSmeup";
import { cleanData } from "./libGibus/functions/forSmeup";
import { dim } from "./libGibus/imballo/col_0023";


//regola dell'imballo fatta in test, quasi sicuramente va cancellata
//dato che l'ambiente di produzione avrà la sua numerazione
export const REG0014314: Rule = async (data) => {

    let filterVariables: any = (await import("./libGibus/functionVariables")).niente;
    cleanData(data);//SERVE la pulizia, così non serve mettere "§" davanti alle variabili di input

    data = await functions.asyncInitDataObj(data, filterVariables, '');
    let numGambe = calcNumGambe(data, undefined);

    data = {...data , ...dim()};

    data['D§COEF'] = numGambe;

    return await functions.asyncFinalDataObj(data);
};
