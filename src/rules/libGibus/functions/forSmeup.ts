export { cleanData, calcNumGambe };

function cleanData(data: any) {
    //qua vanno puliti tutti i § che arrivano dalle distinte, dato che gli script sono in comune
    //con altri servizi tipo la generazione degli allegati che legge la cfvari senza §
    for (const key in data) {
        if (key.substring(0, 1) === '§') {
            let cleanKey = key.substring(1);
            data[cleanKey] = data[key];
        }
    }
}

function calcNumGambe(data: any, parms: any) {
    let angolare = "angolare";
    let aggiuntiva = "aggiuntiva";
    let centrale = "centrale";
    type gambeDef = { domanda: string, attr0: string, attr1: string, centraleRules?: string[] };

    let gambeDefList: gambeDef[] = [];
    gambeDefList.push({ "domanda": "FS_MON_ANT1", "attr0": angolare, "attr1": angolare, "centraleRules": ["FS_ANG_AN1_AFR", "FS_ANG_AN1_ALA"] });
    gambeDefList.push({ "domanda": "FS_MON_ANT2", "attr0": angolare, "attr1": angolare, "centraleRules": ["FS_ANG_AN2_AFR", "FS_ANG_AN2_ALA"] });
    gambeDefList.push({ "domanda": "FS_MON_POS1", "attr0": angolare, "attr1": angolare, "centraleRules": ["FS_ANG_PO1_AFR", "FS_ANG_PO1_ALA"] });
    gambeDefList.push({ "domanda": "FS_MON_POS2", "attr0": angolare, "attr1": angolare, "centraleRules": ["FS_ANG_PO2_AFR", "FS_ANG_PO2_ALA"] });
    gambeDefList.push({ "domanda": "FS_MON_POS_1", "attr0": angolare, "attr1": angolare, "centraleRules": ["FS_ANG_PO1_AFR", "FS_ANG_PO1_ALA"] });
    gambeDefList.push({ "domanda": "FS_MON_POS_2", "attr0": angolare, "attr1": angolare, "centraleRules": ["FS_ANG_PO1_AFR", "FS_ANG_PO2_ALA"] });
    gambeDefList.push({ "domanda": "FS_AN_AGG_MUR1", "attr0": angolare, "attr1": angolare });
    gambeDefList.push({ "domanda": "FS_AN_AGG_MUR2", "attr0": angolare, "attr1": angolare });
    gambeDefList.push({ "domanda": "FS_PO_AGG_MUR1", "attr0": angolare, "attr1": angolare });
    gambeDefList.push({ "domanda": "FS_PO_AGG_MUR2", "attr0": angolare, "attr1": angolare });
    gambeDefList.push({ "domanda": "FS_DX_AGG1_CAM1", "attr0": aggiuntiva, "attr1": centrale });
    gambeDefList.push({ "domanda": "FS_DX_AGG2_CAM1", "attr0": aggiuntiva, "attr1": centrale });
    gambeDefList.push({ "domanda": "FS_SX_AGG1_CAM1", "attr0": aggiuntiva, "attr1": centrale });
    gambeDefList.push({ "domanda": "FS_SX_AGG2_CAM1", "attr0": aggiuntiva, "attr1": centrale });
    gambeDefList.push({ "domanda": "FS_AN_AGG1_CAM1", "attr0": aggiuntiva, "attr1": centrale });
    gambeDefList.push({ "domanda": "FS_AN_AGG2_CAM1", "attr0": aggiuntiva, "attr1": centrale });
    gambeDefList.push({ "domanda": "FS_PO_AGG1_CAM1", "attr0": aggiuntiva, "attr1": centrale });
    gambeDefList.push({ "domanda": "FS_PO_AGG2_CAM1", "attr0": aggiuntiva, "attr1": centrale });

//console.dir({gambeDefList :gambeDefList});

    let gambeValidObjList: any = [];
    for (const elem of gambeDefList) {
        if (data[elem.domanda] === 'SI') {
            if (elem.centraleRules) {
                for (const domanda of elem.centraleRules) {
                    if (data[domanda] === 'SI') {
                        elem.attr1 = centrale;//forzo centrale anche se di base è angolare
                    }
                }
            }
            gambeValidObjList.push(elem);
        }
    }

    let retNumber = 0;
    if (parms) {
        //per contare un sottoinsieme, tipo le gambe centrali, le aggiuntive o le angolari
    } else {
        retNumber = gambeValidObjList.length;
    }

    return retNumber;
}