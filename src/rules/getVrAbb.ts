
import { getInfoCol } from "./getInfoCol";


export const getVrAbb = async (codCol : any) => {

    let vrAbb = (await getInfoCol(codCol)).vrAbb;

    return vrAbb;
};
