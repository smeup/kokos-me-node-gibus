export { calcParObjTense }

import { calcTenseInput } from "./class4tense";

import { calcGtechLang } from "../functions/forGtech";

import { getDocData } from "../smeup/query";

async function calcParObjTense(data: any, addParms: any) {
    let SPORGENZA = data.SPOR;
    let LARGHEZZA = data.LARG;
    let LINGUA = calcGtechLang(data['_LIN']);

    let docData;
    if (addParms.docData) docData = addParms.docData
    else docData = await getDocData(data['_CF']);
    let ORDINE = docData.nDoc + ' ' + docData.nRig;
    let CLIENTE = '';
    let MODELLO = "TENSE";
    if (data.TI_INS_T01 == '02') MODELLO = "TENSE PLUS";
    let ACCOPPIAMENTO = "NO";
    if (['01', '02', '03'].includes(data.TI_ACC_T02)) ACCOPPIAMENTO = "YES";
    let TIPO_ACCOPPIAMENTO = '';
    if (data.TI_ACC_T02 == '01') TIPO_ACCOPPIAMENTO = "MAIN";
    if (data.TI_ACC_T02 == '02') TIPO_ACCOPPIAMENTO = "CENTRAL";
    if (data.TI_ACC_T02 == '03') TIPO_ACCOPPIAMENTO = "LATERAL";
    let VERSIONE_TENSE = "ZIP";
    if (data.TI_VER_T01 == '03') VERSIONE_TENSE = "FREE";
    let ALTEZZA_GAMBA_SX = data.H_GAM_SX_T01;
    let TIPO_ATT_SOFFITTO = "";
    let TIPO_SUPP_CASSONETTO = "";
    if (data.TI_SUP_CAS_T01 === '01') TIPO_SUPP_CASSONETTO = "WALL";
    if (data.TI_SUP_CAS_T01 === '02') TIPO_SUPP_CASSONETTO = "CEILING";
    let ALTEZZA_GAMBA_DX = data.H_GAM_DX_T01;
    let GAMBA_TELESCOPICA = "NO";
    let POSIZIONE_GAMBA_TEL = "";
    if (data.TI_GAM_SX_T01 === '03') {
        GAMBA_TELESCOPICA = "YES";
        POSIZIONE_GAMBA_TEL = "LEFT";
    }
    if (data.TI_GAM_DX_T01 === '03') {
        GAMBA_TELESCOPICA = "YES";
        POSIZIONE_GAMBA_TEL = "RIGHT";
    }
    let VERSIONE_SUPPORTO = "da rivedere";
    let TIPOLOGIA_SUPPORTO = "da rivedere";
    let SUPPORTI_AGGIUNTIVI_GUIDA = 'NO';
    let N_SUPP_AGGIUNTIVI = 0;
    let VOLANT = "NO";
    if (data.FS_VOL_T01 === 'SI') VOLANT = "YES";
    let ALTEZZA_VOLANT = data.H_VOL_T01;
    let FRANGITRATTA = "NO";
    if ((data.NR_FRA_T03 - data.NR_FRA_T04) === 1) FRANGITRATTA = "1";//IL TOTALE MENO GLI OBBLIGATORI
    if (data.NR_FRA_T03 === 2) FRANGITRATTA = "MAX 2";
    let TETTUCCIO = "NO";
    if (data.FS_TET_T01 === 'SI') TETTUCCIO = "YES";
    let MOTORE = '';
    if (data.TI_COM_T01 === '01') MOTORE = "";//GIBUS 24V
    if (data.TI_COM_T01 === '02') MOTORE = "SOMFY IO";
    if (data.TI_COM_T01 === '03') MOTORE = "SOMFY RTS";
    if (data.TI_COM_T01 === '04') MOTORE = "CHERUBINI RX";
    if (data.TI_COM_T01 === '05') MOTORE = "";//NEXTA
    if (data.TI_COM_T01 === '06') MOTORE = "";//CHERUBINI ZRX
    if (data.TI_COM_T01 === '07') MOTORE = "CHERUBINI WIRE";//CHERUBINI ZRX
    if (data.TI_COM_T01 === '08') MOTORE = "SIMU SR";//SIMU Hz --> faccio diventare SIMU SR
    if (data.TI_COM_T01 === '09') MOTORE = "SOMFY WT";
    if (data.TI_COM_T01 === '10') MOTORE = "SIMU SM";
    if (data.TI_COM_T01 === '11') MOTORE = "NICE"; //da introdurre

    let ALTEZZA_SUPP_GUIDA_SX = data.H_SUP_GUI_SX;
    let ALTEZZA_SUPP_GUIDA_DX = data.H_SUP_GUI_DX;

    let iFR1 = 'No';
    if (data.NR_FRA_T03 >= 1) iFR1 = 'Yes';
    let iFR2 = 'No';
    if (data.NR_FRA_T03 >= 2) iFR2 = 'Yes';

    let iFR1_led = 'No';
    if (data.FS_LED_T05 >= 'SI') iFR1_led = 'Yes';
    let iFR2_led = 'No';
    if (data.FS_LED_T06 == 'SI') iFR2_led = 'Yes';

    let iFR1_pos = 0;
    if (data.INT_FRA_T01) iFR1_pos = parseInt(data.INT_FRA_T01);
    let iFR2_pos = 0;
    if (data.INT_FRA_T02) iFR2_pos = parseInt(data.INT_FRA_T02);

    let LED_CASSONETTO = 'NO';//NO;YES   
    if (data.FS_LED_T03 == 'SI') LED_CASSONETTO = 'YES';
    let LED_GUIDE = 'NO';//NO;YES
    if (data.FS_LED_T04 == 'SI') LED_GUIDE = 'YES';
    
    let LED = 'NO';//NO;3000K;4000K      
    if (data.TI_TEM_LED) LED = data.TI_TEM_LED + 'K';

    let LATO_MOTORE;//LEFT;RIGHT  
    if (data.LA_COM == 'DX') LATO_MOTORE = 'RIGHT';
    else
        if (data.LA_COM == 'SX') LATO_MOTORE = 'LEFT';

    let ALIMENTATORE_LED;//TUBELITE;EXTERNAL    

    let parObjTense: any = calcTenseInput(SPORGENZA,
        LARGHEZZA,  ORDINE, CLIENTE,MODELLO, ACCOPPIAMENTO, TIPO_ACCOPPIAMENTO,
        VERSIONE_TENSE, ALTEZZA_GAMBA_SX, ALTEZZA_GAMBA_DX, TIPO_ATT_SOFFITTO, TIPO_SUPP_CASSONETTO,
        GAMBA_TELESCOPICA, POSIZIONE_GAMBA_TEL, VERSIONE_SUPPORTO,
        TIPOLOGIA_SUPPORTO, SUPPORTI_AGGIUNTIVI_GUIDA, N_SUPP_AGGIUNTIVI,
        ALTEZZA_SUPP_GUIDA_SX, ALTEZZA_SUPP_GUIDA_DX,
        iFR1, iFR2, iFR1_led, iFR2_led,
        VOLANT, ALTEZZA_VOLANT, TETTUCCIO,
        iFR1_pos, iFR2_pos,
        MOTORE, LATO_MOTORE, LED, ALIMENTATORE_LED, LED_CASSONETTO, LED_GUIDE
    );
    
    //LEFT;RIGHT  
    console.dir({parObjTense : parObjTense});

    //MODELLO,  LARGHEZZA, SPORGENZA, ORDINE, CLIENTE, ACCOPPIAMENTO, TIPO_ACCOPPIAMENTO, VERSIONE_TENSE, ALTEZZA_GAMBA_SX, TIPO_SUPP_CASSONETTO, TIPO_ATT_SOFFITTO, ALTEZZA_GAMBA_DX, GAMBA_TELESCOPICA, POSIZIONE_GAMBA_TEL, VERSIONE_SUPPORTO, TIPOLOGIA_SUPPORTO, SUPPORTI_AGGIUNTIVI_GUIDA, N_SUPP_AGGIUNTIVI, ALTEZZA_SUPPORTO_GUIDA, VOLANT, ALTEZZA_VOLANT, FRANGITRATTA, POS_FRANG, TETTUCCIO, MOTORE, LATO_MOTORE, LED, ALIMENTATORE_LED, LED_CASSONETTO, LED_FRANGITRATTA, LED_GUIDE)

    //MODELLO, "TENSE" o "TENSE PLUS" 
    //  LARGHEZZA, SPORGENZA, 
    // ORDINE, "" 
    // CLIENTE, ""
    //  ACCOPPIAMENTO, "YES" "NO"
    //  TIPO_ACCOPPIAMENTO, "MAIN" "CENTRAL" "LATERAL" (VUOTO SE ACCOPPIAMENTO = NO)
    //  VERSIONE_TENSE, "ZIP" "FREE"
    //  ALTEZZA_GAMBA_SX, GIA' DICHIARATA NEL CONFIGURATORE 
    // TIPO_SUPP_CASSONETTO, TI_SUP_CAS_T01 (WALL;CEILING)  
    // TIPO_ATT_SOFFITTO,  (VUOTA INTANTO) ""
    // ALTEZZA_GAMBA_DX, GIA' DICHIARATA NEL CONFIGURATORE 
    //  GAMBA_TELESCOPICA, "YES" "NO" yes, basta che almeno una sia telescopica
    //  POSIZIONE_GAMBA_TEL, "LEFT" "RIGHT"
    //  VERSIONE_SUPPORTO, DA RIVEDERE 
    // TIPOLOGIA_SUPPORTO, DA RIVEDERE 
    // SUPPORTI_AGGIUNTIVI_GUIDA, "NO" fisso
    //  N_SUPP_AGGIUNTIVI, 0 fisso
    //  ALTEZZA_SUPPORTO_GUIDA, 7 fisso
    // VOLANT, "YES" or "NO"  FS_VOL_T01
    // ALTEZZA_VOLANT, H_VOL_T01
    // FRANGITRATTA, 0-->"NO" 2 --> "MAX 2" (se viene chiesto uno come optional) --> "1"
    //  POS_FRANG, DA RIVEDERE
    // TETTUCCIO, "YES" or "NO" FS_TET_T01
    // MOTORE,
    //SOMFY IO;SOMFY RTS;SOMFY WT;CHERUBINI RX;CHERUBINI WIRE;NICE;SIMU SM;SIMU SR
    //
    //  LATO_MOTORE, LED, ALIMENTATORE_LED, LED_CASSONETTO, LED_FRANGITRATTA, LED_GUIDE)

    return parObjTense;
}

function calcAboveBelow(inpString: string) {
    let retString = inpString;
    if (inpString == '01') retString = 'ABOVE';
    if (inpString == '02') retString = 'BELOW';
    return retString
}