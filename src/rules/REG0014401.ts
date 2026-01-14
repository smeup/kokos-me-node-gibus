import { _isMessageFieldWithRole } from "@langchain/core/messages";
import { Rule } from "../types/general";
import { functions } from "./libGibus/functions";


//regola dell'imballo fatta in test, quasi sicuramente va cancellata
//dato che l'ambiente di produzione avrà la sua numerazione
export const REG0014401: Rule = async (data) => {

    let filterVariables: any = (await import("./libGibus/functionVariables")).niente;

    data = await functions.asyncInitDataObj(data, filterVariables, '');

    let theNumber = 0;
    let theDomList = ["TI_TE_MON_ANT1","TI_TE_MON_ANT2","TI_TE_MON_POS1","TI_TE_MON_POS2",
    "TI_TE_AN_SB_AN1", "TI_TE_AN_AG1", "TI_TE_AN_AG2","TI_TE_AN_SB_AN2",
    "TI_TE_SX_SB_AN1", "TI_TE_SX_AG1", "TI_TE_SX_AG2", "TI_TE_SX_SB_PO1",
    "TI_TE_DX_SB_AN2", "TI_TE_DX_AG1", "TI_TE_DX_AG2","TI_TE_DX_SB_PO2", 
    "TI_TE_PO_SB_PO1", "TI_TE_PO_AG1", "TI_TE_PO_AG2", "TI_TE_PO_SB_PO2"]

    for (const theDom of theDomList) {
        if(data["§" + theDom] === '03') theNumber++;
    }

    data["*CF"] = theNumber;

    return await functions.asyncFinalDataObj(data);
};
