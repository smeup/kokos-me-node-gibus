

import { functions } from "./libGibus/functions";

export const VUOTA = async (data: any) => {

    let filterVariables: any = (await import("./libGibus/functionVariables")).niente;

    data = await functions.asyncInitDataObj(data, filterVariables, '');

    return await functions.asyncFinalDataObj(data);
};
