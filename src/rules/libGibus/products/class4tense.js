export { C_2323 as tenseClass };

export { creaInputFor_2323 as calcTenseInput };


/* [ric_id] 2323*/
/* [time init COD] 2025-12-12 09:32:23*/


///////////////////////////////////////////////////////////////////////////
/////////////////////// crea funzione di test della classe /////////////////

/*

----------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------
[SPORGENZA]                   Projection (cm)
----------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------


----------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------
[LARGHEZZA]                   Width (cm)  MIN 166 (227 W/TUBELITE)    
----------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------


----------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------
[ORDINE]                      Order Number   
----------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------


----------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------
[CLIENTE]                     Customer       
----------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------


----------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------
[MODELLO]                     Version        
possible values: 
 - TENSE
 - TENSE PLUS    
----------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------


----------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------
[ACCOPPIAMENTO]               Coupling       
possible values: 
 - NO
 - YES
----------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------


----------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------
[TIPO_ACCOPPIAMENTO]          Coupling Type  
possible values: 
 - MAIN
 - CENTRAL
 - LATERAL
Enabled if:                                                                                         ACCOPPIAMENTO == 'YES'

----------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------


----------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------
[VERSIONE_TENSE]              Tense Version   
possible values: 
 - ZIP
 - FREE
Enabled if:                                                                                         MODELLO=='TENSE'  
----------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------


----------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------
[ALTEZZA_GAMBA_SX]            Left Post Height (cm)  
Enabled if:                                                                                         MODELLO == 'TENSE PLUS'
----------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------


----------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------
[ALTEZZA_GAMBA_DX]            Right Post Height (cm)  
Enabled if:                                                                                         MODELLO=='TENSE PLUS'
----------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------


----------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------
[TIPO_ATT_SOFFITTO]           Ceiling Type   
possible values: 
 - STANDARD
 - FIX POSITION  
Enabled if:                                                                                         (MODELLO== 'TENSE PLUS')&&(TIPO_SUPP_CASSONETTO == 'CEILING')    
----------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------


----------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------
[TIPO_SUPP_CASSONETTO]        Cassette Support Type
possible values: 
 - WALL
 - CEILING
Enabled if:                                                                                         MODELLO == 'TENSE PLUS'  
----------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------


----------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------
[GAMBA_TELESCOPICA]           Telescopic Post 
possible values: 
 - NO
 - YES
Enabled if:                                                                                         (MODELLO == 'TENSE PLUS')&&(ACCOPPIAMENTO=='NO')  
----------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------


----------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------
[POSIZIONE_GAMBA_TEL]         Telescopic Post Position
possible values: 
 - LEFT
 - RIGHT
Enabled if:                                                                                         (MODELLO== 'TENSE PLUS') &&(GAMBA_TELESCOPICA=='YES')
----------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------


----------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------
[VERSIONE_SUPPORTO]           Guide Support Version
possible values: 
 - LAY-IN
 - HUNG
Enabled if:                                                                                         MODELLO == 'TENSE'  
----------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------


----------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------
[TIPOLOGIA_SUPPORTO]          Guide Support Type
possible values: 
 - STANDARD
 - NICHE
 - MISALIGNED
Enabled if:                                                                                         MODELLO == 'TENSE' 
----------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------


----------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------
[SUPPORTI_AGGIUNTIVI_GUIDA]   Additional Guide Support
possible values: 
 - NO
 - YES
Enabled if:                                                                                          MODELLO=='TENSE'   
----------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------


----------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------
[N_SUPP_AGGIUNTIVI]           Additional Support  QTY
Enabled if:                                                                                         (SUPPORTI_AGGIUNTIVI_GUIDA=='YES') && (MODELLO=='TENSE') 
----------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------


----------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------
[ALTEZZA_SUPP_GUIDA_SX]       Height Holder Type Guide Left
Enabled if:                                                                                          MODELLO=='TENSE'  
----------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------


----------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------
[ALTEZZA_SUPP_GUIDA_DX]       Height Holder Type Guide Right
Enabled if:                                                                                           MODELLO=='TENSE'   
----------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------


----------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------
[iFR1]                        Hor Profile 1    
possible values: 
 - No
 - Yes  
----------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------


----------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------
[iFR2]                        Hor Profile 2   
possible values: 
 - No
 - Yes  
Enabled if:                                                                                         iFR1=='Yes'
----------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------


----------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------
[iFR1_led]                    Led on Hor Profile 1   
possible values: 
 - No
 - Yes  
Enabled if:                                                                                         iFR1=='Yes'
----------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------


----------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------
[iFR2_led]                    Led on Hor Profile 2    
possible values: 
 - No
 - Yes  
Enabled if:                                                                                         (iFR1=='Yes'&&iFR2=='Yes')
----------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------


----------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------
[VOLANT]                      Volant         
possible values: 
 - NO
 - YES
----------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------


----------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------
[ALTEZZA_VOLANT]              Volant Height (cm)
Enabled if:                                                                                          VOLANT=='YES'
----------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------


----------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------
[TETTUCCIO]                   Roof           
possible values: 
 - NO
 - YES
Enabled if:                                                                                         (((MODELLO=='TENSE PLUS')&&(GAMBA_TELESCOPICA=='YES'))||((MODELLO =='TENSE PLUS')&&(GAMBA_TELESCOPICA='NO')&&(TIPO_SUPP_CASSONETTO== 'WALL'))) 

----------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------


----------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------
[iFR1_pos]                    Y Position Horizontal Profile 1(cm)        
Enabled if:                                                                                          iFR1=='Yes'
----------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------


----------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------
[iFR2_pos]                    Y Position Horizontal Profile 2 (cm)        
Enabled if:                                                                                          iFR1=='Yes'&&iFR2=='Yes'
----------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------


----------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------
[MOTORE]                      Command        
possible values: 
 - SOMFY IO
 - SOMFY RTS
 - SOMFY WT
 - CHERUBINI RX
 - CHERUBINI WIRE
 - NICE
 - SIMU SM
 - SIMU SR 
----------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------


----------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------
[LATO_MOTORE]                 Motor Position 
possible values: 
 - LEFT
 - RIGHT
----------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------


----------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------
[LED]                         Led System     
possible values: 
 - NO
 - 3000K
 - 4000K
----------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------


----------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------
[ALIMENTATORE_LED]            Led Power Supply
possible values: 
 - TUBELITE
 - EXTERNAL
Enabled if:                                                                                          LED!='NO'
----------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------


----------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------
[LED_CASSONETTO]              Cassette LED   
possible values: 
 - NO
 - YES
Enabled if:                                                                                          LED !='NO' 
 
----------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------


----------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------
[LED_GUIDE]                   Guide LED      
possible values: 
 - NO
 - YES
Enabled if:                                                                                         LED!='NO'&&((MODELLO=='TENSE PLUS'||((MODELLO=='TENSE')&&(VERSIONE_SUPPORTO=='HUNG')&&((500 > LARGHEZZA)||(500 >SPORGENZA))))&&(POS_FRANGI_STD=='ABOVE'||POS_FRANGI_OPT1!='BELOW'||POS_FRANGI_OPT2!='BELOW'))

----------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------


*/


var my_2323 = {};

function Test_2323(){
let obj = creaInputFor_2323(SPORGENZA, LARGHEZZA, ORDINE, CLIENTE, MODELLO, ACCOPPIAMENTO, TIPO_ACCOPPIAMENTO, VERSIONE_TENSE, ALTEZZA_GAMBA_SX, ALTEZZA_GAMBA_DX, TIPO_ATT_SOFFITTO, TIPO_SUPP_CASSONETTO, GAMBA_TELESCOPICA, POSIZIONE_GAMBA_TEL, VERSIONE_SUPPORTO, TIPOLOGIA_SUPPORTO, SUPPORTI_AGGIUNTIVI_GUIDA, N_SUPP_AGGIUNTIVI, ALTEZZA_SUPP_GUIDA_SX, ALTEZZA_SUPP_GUIDA_DX, iFR1, iFR2, iFR1_led, iFR2_led, VOLANT, ALTEZZA_VOLANT, TETTUCCIO, iFR1_pos, iFR2_pos, MOTORE, LATO_MOTORE, LED, ALIMENTATORE_LED, LED_CASSONETTO, LED_GUIDE);
my_2323 = new C_2323(obj);
}
///////////////////////////////////////////////////////////////////////////
///////////////////////////////////////////////////////////////////////////




///////////////////////////////////////////////////////////////////////////
/////////////////////// crea oggetto di input alla classe /////////////////

function creaInputFor_2323(SPORGENZA, LARGHEZZA, ORDINE, CLIENTE, MODELLO, ACCOPPIAMENTO, TIPO_ACCOPPIAMENTO, VERSIONE_TENSE, ALTEZZA_GAMBA_SX, ALTEZZA_GAMBA_DX, TIPO_ATT_SOFFITTO, TIPO_SUPP_CASSONETTO, GAMBA_TELESCOPICA, POSIZIONE_GAMBA_TEL, VERSIONE_SUPPORTO, TIPOLOGIA_SUPPORTO, SUPPORTI_AGGIUNTIVI_GUIDA, N_SUPP_AGGIUNTIVI, ALTEZZA_SUPP_GUIDA_SX, ALTEZZA_SUPP_GUIDA_DX, iFR1, iFR2, iFR1_led, iFR2_led, VOLANT, ALTEZZA_VOLANT, TETTUCCIO, iFR1_pos, iFR2_pos, MOTORE, LATO_MOTORE, LED, ALIMENTATORE_LED, LED_CASSONETTO, LED_GUIDE)
{
let out = {}
    out.SPORGENZA              = SPORGENZA;
    out.LARGHEZZA              = LARGHEZZA;
    out.ORDINE                 = ORDINE;
    out.CLIENTE                = CLIENTE;
    out.MODELLO                = MODELLO;
    out.ACCOPPIAMENTO          = ACCOPPIAMENTO;
    out.TIPO_ACCOPPIAMENTO     = TIPO_ACCOPPIAMENTO;
    out.VERSIONE_TENSE         = VERSIONE_TENSE;
    out.ALTEZZA_GAMBA_SX       = ALTEZZA_GAMBA_SX;
    out.ALTEZZA_GAMBA_DX       = ALTEZZA_GAMBA_DX;
    out.TIPO_ATT_SOFFITTO      = TIPO_ATT_SOFFITTO;
    out.TIPO_SUPP_CASSONETTO   = TIPO_SUPP_CASSONETTO;
    out.GAMBA_TELESCOPICA      = GAMBA_TELESCOPICA;
    out.POSIZIONE_GAMBA_TEL    = POSIZIONE_GAMBA_TEL;
    out.VERSIONE_SUPPORTO      = VERSIONE_SUPPORTO;
    out.TIPOLOGIA_SUPPORTO     = TIPOLOGIA_SUPPORTO;
    out.SUPPORTI_AGGIUNTIVI_GUIDA = SUPPORTI_AGGIUNTIVI_GUIDA;
    out.N_SUPP_AGGIUNTIVI      = N_SUPP_AGGIUNTIVI;
    out.ALTEZZA_SUPP_GUIDA_SX  = ALTEZZA_SUPP_GUIDA_SX;
    out.ALTEZZA_SUPP_GUIDA_DX  = ALTEZZA_SUPP_GUIDA_DX;
    out.iFR1                   = iFR1;
    out.iFR2                   = iFR2;
    out.iFR1_led               = iFR1_led;
    out.iFR2_led               = iFR2_led;
    out.VOLANT                 = VOLANT;
    out.ALTEZZA_VOLANT         = ALTEZZA_VOLANT;
    out.TETTUCCIO              = TETTUCCIO;
    out.iFR1_pos               = iFR1_pos;
    out.iFR2_pos               = iFR2_pos;
    out.MOTORE                 = MOTORE;
    out.LATO_MOTORE            = LATO_MOTORE;
    out.LED                    = LED;
    out.ALIMENTATORE_LED       = ALIMENTATORE_LED;
    out.LED_CASSONETTO         = LED_CASSONETTO;
    out.LED_GUIDE              = LED_GUIDE;
    return out;
}
///////////////////////////////////////////////////////////////////////////
///////////////////////////////////////////////////////////////////////////


///////////////////////////////////////////////////////////////////////////
///////////////////////////////////////////////////////////////////////////
///////////////////////      classe                       /////////////////


class C_2323 {
    constructor(input) {
      this.input              = this.cloneMyObj(input);
      this.extra_var          = this.cloneMyObj(this.crea_extra_var());

      this.update_extra_var();
      this.LISTA_BOM_TOTALE   = [];

      this.FISHER_EL          = this.cloneMyObj(this.crea_FISHER_ELEM());
      this.FISHER_COD         = this.cloneMyObj(this.crea_FISHER_COD());

      

      this.CreaListaTotale();
      this.BOM                = this.cloneMyObj(this.trasforma_LBTtoBOM());
      this.ElaboraBOMperSMEUP();

      
      this.lista_SVG          = [];
      try {this.lista_SVG     = this.creaSVG(this.cloneMyObj(this.input));} catch (error) {};
    }




    cloneMyObj(obj){
      return JSON.parse(JSON.stringify(obj))
    };



    

up2date_SUPPORTI_GUIDA(){
	let out = null;
  
	var tot = 0;

	switch (true) {
	    case (this.input.SPORGENZA<=200):
	        tot = 2;
	        break;
	    case (this.input.SPORGENZA<=300):
	        tot = 3;
	        break;
	    case (this.input.SPORGENZA<=400):
	        tot = 4;
	        break;
	    case (this.input.SPORGENZA<=500):
	        tot = 5;
	        break;
	    case (this.input.SPORGENZA<=550):
	        tot = 6;
	        break;
	    case (this.input.SPORGENZA<=600):
	        tot = 7;
	        break;
	    default:
	        tot = 8;
	        break;
	}
    
 
	// mandatory output ----------------------------------- 
	out = tot;
 
  
	this.extra_var.SUPPORTI_GUIDA       = out;
}

up2date_LARGHEZZA_VOLANT(){
	let out = null;
	  var tmp = 0;

	if(this.input.VERSIONE_TENSE == 'FREE')
	    tmp = 10.1;
	else
	    tmp = 14.5;
 
	 out = this.input.LARGHEZZA - tmp;    
	this.extra_var.LARGHEZZA_VOLANT     = out;
}

up2date_TIPOLOGIA_SUPPORTO_GUIDA(){
	let out = null;
	/*this.input.VERSIONE_SUPPORTO 'HUNG'
	this.input.VERSIONE_SUPPORTO 'LAY - IN'
	this.input.TIPOLOGIA_SUPPORTO 'STANDARD'
	this.input.TIPOLOGIA_SUPPORTO 'NICHE'
	this.input.TIPOLOGIA_SUPPORTO 'MISALIGNED' */
	var prodotto = 0;
	var moltiplicando = 0;
	var moltiplicatore = 0;

	switch (this.input.VERSIONE_SUPPORTO) {
	    case ('HUNG'):
	        moltiplicando = 2;
	        break;
	    case ('LAY - IN'):
	        moltiplicando = 3;
	        break;
	}

	switch (this.input.TIPOLOGIA_SUPPORTO) {
	    case ('STANDARD'):
	        moltiplicatore = 5;
	        break;
	    case ('NICHE'):
	        moltiplicatore = 7;
	        break; 
	    case ('MISALIGNED'):
	        moltiplicatore = 11;
	        break;
	}

	prodotto = moltiplicando * moltiplicatore;

	// mandatory output ----------------------------------- 
	out = prodotto;
	this.extra_var.TIPOLOGIA_SUPPORTO_GUIDA = out;
}

up2date_TIPOLOGIA_SUPPORTO_GUIDA_ACC(){
	let out = null;
	/*this.input.VERSIONE_SUPPORTO 'HUNG'
	this.input.VERSIONE_SUPPORTO 'LAY - IN'
	this.input.TIPOLOGIA_SUPPORTO 'STANDARD'
	this.input.TIPOLOGIA_SUPPORTO 'NICHE'
	this.input.TIPOLOGIA_SUPPORTO 'MISALIGNED' */
	var prodotto = 0;
	var moltiplicando = 0;
	var moltiplicatore = 0;

	switch (this.input.VERSIONE_SUPPORTO) {
	    case ('HUNG'):
	        moltiplicando = 2;
	        break;
	    case ('LAY - IN'):
	        moltiplicando = 3;
	        break;
	}

	if(this.input.ACCOPPIAMENTO == 'YES' )
	    moltiplicatore = 13;
	else
	    switch (this.input.TIPOLOGIA_SUPPORTO) {
	        case ('STANDARD'):
	            moltiplicatore = 5;
	            break;
	        case ('NICHE'):
	            moltiplicatore = 7;
	            break; 
	        case ('MISALIGNED'):
	            moltiplicatore = 11;
	            break;
	    }

	prodotto = moltiplicando * moltiplicatore;

	// mandatory output ----------------------------------- 
	out = prodotto;
	this.extra_var.TIPOLOGIA_SUPPORTO_GUIDA_ACC = out;
}

up2date_FORZATORE(){
	let out = null;
	   if((this.input.MODELLO=='TENSE PLUS')&&(this.input.GAMBA_TELESCOPICA=='YES'))
	    this.input.ACCOPPIAMENTO = 'NO';
    
      
	this.extra_var.FORZATORE            = out;
}

up2date_oFR1(){
	let out = null;
	 out = 0;  
	this.extra_var.oFR1                 = out;
}

up2date_oFR2(){
	let out = null;
	out = 0;   
	this.extra_var.oFR2                 = out;
}

up2date_AREA_TELO(){
	let out = null;
	out = parseFloat(this.extra_var.LARGHEZZA_TELO*this.extra_var.SPORGENZA_TELO);
	this.extra_var.AREA_TELO            = out;
}

up2date_LARGHEZZA_TELO(){
	let out = null;
	var tmp = 0;
	var riduzione = 0.5;

	if((this.input.MODELLO=='TENSE')&&(this.input.VERSIONE_TENSE == 'FREE'))
	    tmp = 14.5;
	else
	    tmp = 13.7;
 
	 out = this.input.LARGHEZZA - tmp - riduzione;    
	this.extra_var.LARGHEZZA_TELO       = out;
}

up2date_LARGHEZZA_TELO_VOLANT(){
	let out = null;
	 out = this.extra_var.LARGHEZZA_VOLANT - 8.2;
	this.extra_var.LARGHEZZA_TELO_VOLANT = out;
}

up2date_SPORGENZA_TELO(){
	let out = null;
	   out = this.input.SPORGENZA + 31.5;     
	this.extra_var.SPORGENZA_TELO       = out;
}

up2date_SPORGENZA_TELO_VOLANT(){
	let out = null;
	   out = this.input.ALTEZZA_VOLANT;
	this.extra_var.SPORGENZA_TELO_VOLANT = out;
}

up2date_RULLO(){
	let out = null;
	var tmp = 0;

	if((this.input.LARGHEZZA>=550) || (this.input.SPORGENZA>=550))
	tmp = 2; //Ã˜ 100
	else
	tmp = 1; //Ã˜ 85

	out = tmp;    
	this.extra_var.RULLO                = out;
}

up2date_DECISION(){
	let out = null;
	 if( this.input.iFR1=='Yes'||
	    ( this.input.MODELLO =='TENSE' && (this.input.LARGHEZZA >= 500||this.input.SPORGENZA >= 500) ) ||
	    ( this.input.MODELLO == 'TENSE PLUS')
	  )
	{
	    this.extra_var.oFR1 = 1;
	}

	if( this.input.iFR2=='Yes')
	{
	    this.extra_var.oFR2 = 1;
	}

	out = 0;  
	this.extra_var.DECISION             = out;
}

crea_extra_var(){
    let out                        = {};
    out.SUPPORTI_GUIDA                  = null;
    out.LARGHEZZA_VOLANT                = null;
    out.TIPOLOGIA_SUPPORTO_GUIDA        = null;
    out.TIPOLOGIA_SUPPORTO_GUIDA_ACC    = null;
    out.FORZATORE                       = null;
    out.oFR1                            = null;
    out.oFR2                            = null;
    out.AREA_TELO                       = null;
    out.LARGHEZZA_TELO                  = null;
    out.LARGHEZZA_TELO_VOLANT           = null;
    out.SPORGENZA_TELO                  = null;
    out.SPORGENZA_TELO_VOLANT           = null;
    out.RULLO                           = null;
    out.DECISION                        = null;

    return out;
  }


    

update_extra_var(){
    this.up2date_SUPPORTI_GUIDA();
    this.up2date_LARGHEZZA_VOLANT();
    this.up2date_TIPOLOGIA_SUPPORTO_GUIDA();
    this.up2date_TIPOLOGIA_SUPPORTO_GUIDA_ACC();
    this.up2date_FORZATORE();
    this.up2date_oFR1();
    this.up2date_oFR2();
    this.up2date_AREA_TELO();
    this.up2date_LARGHEZZA_TELO();
    this.up2date_LARGHEZZA_TELO_VOLANT();
    this.up2date_SPORGENZA_TELO();
    this.up2date_SPORGENZA_TELO_VOLANT();
    this.up2date_RULLO();
    this.up2date_DECISION();
}


    
  crea_FISHER_ELEM(){

          let FISHER_EL = [
{  'key': '0',  'rifcode': '',  'parent': '',  'parent_key': '',  'livello': '0',  'posizione': '0',  'tipo_kit': '',  'funzione': {'codice': "$"} }, 
{  'key': '1',  'rifcode': '272344',  'parent': '',  'parent_key': '',  'livello': '0',  'posizione': '01',  'tipo_kit': '',  'funzione': {'codice': " if((this.input.MODELLO=='TENSE PLUS')||((this.input.MODELLO=='TENSE')&&(this.input.VERSIONE_TENSE=='ZIP')))$pezzi = 1;$else$pezzi = 0;  $"} }, 
{  'key': '2',  'rifcode': '272346',  'parent': '',  'parent_key': '',  'livello': '0',  'posizione': '02',  'tipo_kit': '',  'funzione': {'codice': "if((this.input.MODELLO=='TENSE')&&(this.input.VERSIONE_TENSE=='FREE'))$pezzi = 1;$else$pezzi = 0;$"} }, 
{  'key': '3',  'rifcode': 'GR0344',  'parent': '',  'parent_key': '',  'livello': '0',  'posizione': 'GR0344',  'tipo_kit': '6',  'funzione': {'codice': " //GRUPPO CASSONETTO CON FRONTALE$pezzi = 1;$  $extra.inherit.ref = 'P1_P2';$  $"} }, 
{  'key': '3-0',  'rifcode': 'GR0348',  'parent': 'GR0344',  'parent_key': '3',  'livello': '1',  'posizione': '01',  'tipo_kit': '6',  'funzione': {'codice': "pezzi = 1;   $"} }, 
{  'key': '3-0-0',  'rifcode': 'TS_TELO',  'parent': 'GR0348',  'parent_key': '3-0',  'livello': '2',  'posizione': '00',  'tipo_kit': '',  'funzione': {'codice': "/*  var vt = [$        [],$        []$    ];$    $var intestazione = new Array();$intestazione = ['Width (cm)','Projection (cm)'];    $vt[0][0]=this.extra_var.LARGHEZZA_TELO;$vt[0][1]=this.extra_var.SPORGENZA_TELO;$$pezzi = 1;$vettore = vt;$$vettore.splice(0, 0, intestazione);$$nota = 'Fabric Dimensions';   $*/  $"} }, 
{  'key': '3-0-1',  'rifcode': '146159',  'parent': 'GR0348',  'parent_key': '3-0',  'livello': '2',  'posizione': '01',  'tipo_kit': '',  'funzione': {'codice': "//trascinatore$ pezzi = 1;     $"} }, 
{  'key': '3-0-2',  'rifcode': '111161',  'parent': 'GR0348',  'parent_key': '3-0',  'livello': '2',  'posizione': '02',  'tipo_kit': '',  'funzione': {'codice': "var tmp = 0;$$if((this.input.MODELLO == 'TENSE PLUS') || ((this.input.MODELLO == 'TENSE') && (this.input.VERSIONE_TENSE == 'ZIP')))$tmp = 1;$else$tmp = 0;$$if(this.extra_var.RULLO == 2)$pezzi = 2 * tmp;$else$pezzi = 0;        $"} }, 
{  'key': '3-0-3',  'rifcode': '111060',  'parent': 'GR0348',  'parent_key': '3-0',  'livello': '2',  'posizione': '02',  'tipo_kit': '',  'funzione': {'codice': "var tmp = 0;$$if((this.input.MODELLO == 'TENSE PLUS') || ((this.input.MODELLO == 'TENSE') && (this.input.VERSIONE_TENSE == 'ZIP')))$tmp = 1;$else$tmp = 0;$$if(this.extra_var.RULLO == 1)$pezzi = 2 * tmp;$else$pezzi = 0;        $"} }, 
{  'key': '3-0-4',  'rifcode': '272356',  'parent': 'GR0348',  'parent_key': '3-0',  'livello': '2',  'posizione': '03',  'tipo_kit': '',  'funzione': {'codice': "pezzi = 1;$"} }, 
{  'key': '3-0-5',  'rifcode': '272355',  'parent': 'GR0348',  'parent_key': '3-0',  'livello': '2',  'posizione': '04',  'tipo_kit': '',  'funzione': {'codice': "pezzi = 1;   $"} }, 
{  'key': '3-0-6',  'rifcode': '272345',  'parent': 'GR0348',  'parent_key': '3-0',  'livello': '2',  'posizione': '05',  'tipo_kit': '',  'funzione': {'codice': "if((this.input.LED =! 'NO') && (this.input.ALIMENTATORE_LED == 'TUBELITE'))$pezzi = 0 ;$else$pezzi = 1 ;      $"} }, 
{  'key': '3-0-7',  'rifcode': '272348',  'parent': 'GR0348',  'parent_key': '3-0',  'livello': '2',  'posizione': '06',  'tipo_kit': '',  'funzione': {'codice': "if((this.input.LED =! 'NO') && (this.input.ALIMENTATORE_LED == 'TUBELITE'))$pezzi = 2 ;$else$pezzi = 1 ;         $"} }, 
{  'key': '3-0-8',  'rifcode': '010209',  'parent': 'GR0348',  'parent_key': '3-0',  'livello': '2',  'posizione': '07',  'tipo_kit': '',  'funzione': {'codice': "var tmp = 0;$$switch (this.input.MOTORE) {$    case ('SOMFY IO'):$        tmp = 7; //31.10.2025$        break;$    case ('SOMFY RTS'):$        tmp = 5; //31.10.2025$        break;$    case ('SOMFY WT'):$        tmp = 999;$        break;$    case ('CHERUBINI RX'):$        tmp = 17;$        break;$    case ('CHERUBINI WIRE'):$        tmp = 17;$        break;$    case ('NICE'):$        tmp = 15;$        break;        $    /*case ('NICE 24V'):$        tmp = 26;$        break;  */ $    case ('SIMU SM'):$        tmp = 999;$        break;  $    case ('SIMU SR'):$        tmp = 999;$        break; $}$$pezzi = 1; $taglio = tmp;$              $"} }, 
{  'key': '3-0-9',  'rifcode': '030208',  'parent': 'GR0348',  'parent_key': '3-0',  'livello': '2',  'posizione': '08',  'tipo_kit': '',  'funzione': {'codice': "//this.extra_var.RULLO 85 con e senza zip$$var tmp = 0;  $var tmp1 = 0;$$if((this.input.MODELLO == 'TENSE PLUS') || ((this.input.MODELLO == 'TENSE') && (this.input.VERSIONE_TENSE == 'ZIP')))$tmp = 1;$else$tmp = 0;$$if((this.input.MODELLO == 'TENSE') && (this.input.VERSIONE_TENSE == 'FREE'))$tmp1 = 1;$else$tmp1 = 0;$$if(this.extra_var.RULLO == 1)$pezzi = tmp + tmp1;$else$pezzi = 0;$$taglio = (this.input.LARGHEZZA - 19)*tmp + (this.input.LARGHEZZA - 11.1)*tmp1; //31.10.2025$$$          $"} }, 
{  'key': '3-0-10',  'rifcode': '030213',  'parent': 'GR0348',  'parent_key': '3-0',  'livello': '2',  'posizione': '09',  'tipo_kit': '',  'funzione': {'codice': "//this.extra_var.RULLO 100 con e senza zip$$var tmp = 0;  $var tmp1 = 0;$$if((this.input.MODELLO == 'TENSE PLUS') || ((this.input.MODELLO == 'TENSE') && (this.input.VERSIONE_TENSE == 'ZIP')))$tmp = 1;$else$tmp = 0;$$if((this.input.MODELLO == 'TENSE') && (this.input.VERSIONE_TENSE == 'FREE'))$tmp1 = 1;$else$tmp1 = 0;$$if(this.extra_var.RULLO == 2)$pezzi = tmp + tmp1;$else$pezzi = 0;$$taglio = (this.input.LARGHEZZA - 20.3)*tmp + (this.input.LARGHEZZA - 10.1)*tmp1; // da verificare$$          $"} }, 
{  'key': '3-0-11',  'rifcode': '210207',  'parent': 'GR0348',  'parent_key': '3-0',  'livello': '2',  'posizione': '10',  'tipo_kit': '',  'funzione': {'codice': "//calotta this.extra_var.RULLO 85 no zip   $var tmp = 0;$$if((this.input.MODELLO == 'TENSE PLUS') || ((this.input.MODELLO == 'TENSE') && (this.input.VERSIONE_TENSE == 'ZIP')))$tmp = 0;$else$tmp = 1;$$if(this.extra_var.RULLO == 1)$pezzi = 2 * tmp;$else$pezzi = 0;        $"} }, 
{  'key': '3-0-12',  'rifcode': '210289',  'parent': 'GR0348',  'parent_key': '3-0',  'livello': '2',  'posizione': '11',  'tipo_kit': '',  'funzione': {'codice': "//calotta this.extra_var.RULLO 100 no zip   $var tmp = 0;$$if((this.input.MODELLO == 'TENSE PLUS') || ((this.input.MODELLO == 'TENSE') && (this.input.VERSIONE_TENSE == 'ZIP')))$tmp = 0;$else$tmp = 1;$$if(this.extra_var.RULLO == 2)$pezzi = 2 * tmp;$else$pezzi = 0;        $"} }, 
{  'key': '3-0-13',  'rifcode': '146423',  'parent': 'GR0348',  'parent_key': '3-0',  'livello': '2',  'posizione': '12',  'tipo_kit': '',  'funzione': {'codice': "pezzi = 2;   $"} }, 
{  'key': '3-0-14',  'rifcode': '111470',  'parent': 'GR0348',  'parent_key': '3-0',  'livello': '2',  'posizione': '13',  'tipo_kit': '',  'funzione': {'codice': "if(this.extra_var.RULLO == 1)$pezzi = 2 ;$else$pezzi = 0;    $"} }, 
{  'key': '3-0-15',  'rifcode': '111469',  'parent': 'GR0348',  'parent_key': '3-0',  'livello': '2',  'posizione': '14',  'tipo_kit': '',  'funzione': {'codice': "if(this.extra_var.RULLO == 2)$pezzi = 2 ;$else$pezzi = 0;    $"} }, 
{  'key': '3-0-16',  'rifcode': '111472',  'parent': 'GR0348',  'parent_key': '3-0',  'livello': '2',  'posizione': '15',  'tipo_kit': '',  'funzione': {'codice': "if ((this.input.MOTORE == 'CHERUBINI RX') || (this.input.MOTORE == 'CHERUBINI WT'))$pezzi = 1;$else$pezzi = 0;        $"} }, 
{  'key': '3-0-17',  'rifcode': '111473',  'parent': 'GR0348',  'parent_key': '3-0',  'livello': '2',  'posizione': '16',  'tipo_kit': '',  'funzione': {'codice': "if (this.input.MOTORE == 'NICE')$pezzi = 1;$else$pezzi = 0;      $"} }, 
{  'key': '3-0-18',  'rifcode': '111474',  'parent': 'GR0348',  'parent_key': '3-0',  'livello': '2',  'posizione': '17',  'tipo_kit': '',  'funzione': {'codice': "if ((this.input.MOTORE == 'SOMFY IO') || (this.input.MOTORE == 'SOMFY RTS') || (this.input.MOTORE == 'SOMFY WT') || (this.input.MOTORE == 'SIMU SM')|| (this.input.MOTORE == 'SIMU SR'))$pezzi = 1;$else$pezzi = 0;      $"} }, 
{  'key': '3-0-19',  'rifcode': '146428',  'parent': 'GR0348',  'parent_key': '3-0',  'livello': '2',  'posizione': '18',  'tipo_kit': '',  'funzione': {'codice': " //lato guscio supporto molla$ pezzi = 4;  $"} }, 
{  'key': '3-0-20',  'rifcode': '160139',  'parent': 'GR0348',  'parent_key': '3-0',  'livello': '2',  'posizione': '19',  'tipo_kit': '',  'funzione': {'codice': "var tmp = 0;$$if((this.input.MODELLO == 'TENSE PLUS') || ((this.input.MODELLO == 'TENSE') && (this.input.VERSIONE_TENSE == 'ZIP')))$tmp = 1;$else$tmp = 0;$$if(this.extra_var.RULLO == 1)$pezzi = 2 * tmp;$else$pezzi = 0;          $"} }, 
{  'key': '3-0-21',  'rifcode': '160140',  'parent': 'GR0348',  'parent_key': '3-0',  'livello': '2',  'posizione': '20',  'tipo_kit': '',  'funzione': {'codice': "var tmp = 0;$$if((this.input.MODELLO == 'TENSE PLUS') || ((this.input.MODELLO == 'TENSE') && (this.input.VERSIONE_TENSE == 'ZIP')))$tmp = 1;$else$tmp = 0;$$if(this.extra_var.RULLO == 2)$pezzi = 2 * tmp;$else$pezzi = 0; $"} }, 
{  'key': '3-1',  'rifcode': '020154',  'parent': 'GR0344',  'parent_key': '3',  'livello': '1',  'posizione': '02',  'tipo_kit': '',  'funzione': {'codice': "pezzi = 1;$taglio = this.input.LARGHEZZA - 8.9;$"} }, 
{  'key': '3-2',  'rifcode': '020165',  'parent': 'GR0344',  'parent_key': '3',  'livello': '1',  'posizione': '03',  'tipo_kit': '',  'funzione': {'codice': "if(this.input.LED_CASSONETTO == 'YES')$    pezzi = Math.ceil(this.input.LARGHEZZA/50);$else$    pezzi = 0;$    taglio = 20;$// 1 ogni 50cm SOLO quando ci sono i this.input.LED nel cassonetto$"} }, 
{  'key': '3-3',  'rifcode': '020032',  'parent': 'GR0344',  'parent_key': '3',  'livello': '1',  'posizione': '04',  'tipo_kit': '',  'funzione': {'codice': "pezzi = 1;$taglio = this.input.LARGHEZZA - 8.9;$"} }, 
{  'key': '3-4',  'rifcode': '020183',  'parent': 'GR0344',  'parent_key': '3',  'livello': '1',  'posizione': '05',  'tipo_kit': '',  'funzione': {'codice': "  var tmp = 0;$if((this.input.MODELLO == 'TENSE PLUS') || ((this.input.MODELLO == 'TENSE') && (this.input.VERSIONE_TENSE == 'ZIP')))$    tmp = 8.9;$else$    tmp = 13.3;$$taglio = this.input.LARGHEZZA - tmp;    $pezzi = 1;    $"} }, 
{  'key': '3-5',  'rifcode': '272343',  'parent': 'GR0344',  'parent_key': '3',  'livello': '1',  'posizione': '06',  'tipo_kit': '',  'funzione': {'codice': "pezzi = 1;   $"} }, 
{  'key': '3-6',  'rifcode': '122239',  'parent': 'GR0344',  'parent_key': '3',  'livello': '1',  'posizione': '07',  'tipo_kit': '',  'funzione': {'codice': "if(this.input.LARGHEZZA > 450)$    pezzi = 1;$else$    pezzi = 0;   $"} }, 
{  'key': '3-7',  'rifcode': '320111',  'parent': 'GR0344',  'parent_key': '3',  'livello': '1',  'posizione': '08',  'tipo_kit': '',  'funzione': {'codice': "pezzi = 3;$"} }, 
{  'key': '3-8',  'rifcode': '010638',  'parent': 'GR0344',  'parent_key': '3',  'livello': '1',  'posizione': '09',  'tipo_kit': '',  'funzione': {'codice': "pezzi = 1;$taglio = this.input.LARGHEZZA - 8.9;$"} }, 
{  'key': '3-9',  'rifcode': '010627',  'parent': 'GR0344',  'parent_key': '3',  'livello': '1',  'posizione': '10',  'tipo_kit': '',  'funzione': {'codice': "pezzi = 1;$taglio = this.input.LARGHEZZA - 8.9;$"} }, 
{  'key': '3-10',  'rifcode': '010628',  'parent': 'GR0344',  'parent_key': '3',  'livello': '1',  'posizione': '11',  'tipo_kit': '',  'funzione': {'codice': " var tmp = 0;$$if((this.input.MODELLO == 'TENSE') && (this.input.VERSIONE_TENSE == 'FREE'))$    tmp = 8.9;$else$    tmp = 14.9;$$taglio = this.input.LARGHEZZA - tmp;    $pezzi = 1;  $$extra.inherit.lav = 'this.input.LED';$extra.inherit.pos = 'P1_P2';$"} }, 
{  'key': '3-11',  'rifcode': '010634',  'parent': 'GR0344',  'parent_key': '3',  'livello': '1',  'posizione': '12',  'tipo_kit': '',  'funzione': {'codice': " var tmp = 0;$$if((this.input.MODELLO == 'TENSE') && (this.input.VERSIONE_TENSE == 'FREE'))$    tmp = 13.1;$else$    tmp = 17.5;$$pezzi = 1;$taglio = this.input.LARGHEZZA - tmp;  $"} }, 
{  'key': '3-12',  'rifcode': '010630',  'parent': 'GR0344',  'parent_key': '3',  'livello': '1',  'posizione': '13',  'tipo_kit': '',  'funzione': {'codice': " var tmp = 0;$ $if (this.input.VERSIONE_TENSE == 'FREE')$    tmp = 13.3;$else$    tmp = 17.7;$$pezzi = 1;$taglio = this.input.LARGHEZZA - tmp;     $"} }, 
{  'key': '3-13',  'rifcode': '010631',  'parent': 'GR0344',  'parent_key': '3',  'livello': '1',  'posizione': '14',  'tipo_kit': '',  'funzione': {'codice': " var tmp = 0;$$if((this.input.MODELLO == 'TENSE') && (this.input.VERSIONE_TENSE == 'FREE'))$    tmp = 8.9;$else$    tmp = 13.3;$$taglio = this.input.LARGHEZZA - tmp;    $pezzi = 1;  $"} }, 
{  'key': '3-14',  'rifcode': '320051',  'parent': 'GR0344',  'parent_key': '3',  'livello': '1',  'posizione': '15',  'tipo_kit': '',  'funzione': {'codice': " pezzi = Math.ceil(this.input.LARGHEZZA/120);$"} }, 
{  'key': '3-15',  'rifcode': '020145',  'parent': 'GR0344',  'parent_key': '3',  'livello': '1',  'posizione': '16',  'tipo_kit': '',  'funzione': {'codice': "pezzi = 1;$taglio = this.input.LARGHEZZA - 8.9;$"} }, 
{  'key': '3-16',  'rifcode': '020052',  'parent': 'GR0344',  'parent_key': '3',  'livello': '1',  'posizione': '17',  'tipo_kit': '',  'funzione': {'codice': "  var tmp = 0;$$if((this.input.MODELLO == 'TENSE') && (this.input.VERSIONE_TENSE == 'FREE'))$    tmp = 8.9;$else$    tmp = 13.3;$$taglio = this.input.LARGHEZZA - tmp;    $pezzi = 1;    $"} }, 
{  'key': '3-17',  'rifcode': '090364',  'parent': 'GR0344',  'parent_key': '3',  'livello': '1',  'posizione': '18',  'tipo_kit': '',  'funzione': {'codice': "if(this.input.LARGHEZZA > 450)$    pezzi = 1;$else$    pezzi = 0;$"} }, 
{  'key': '3-18',  'rifcode': '146409',  'parent': 'GR0344',  'parent_key': '3',  'livello': '1',  'posizione': '19',  'tipo_kit': '',  'funzione': {'codice': " pezzi = 3 ;// frontale  $"} }, 
{  'key': '3-19',  'rifcode': '140769',  'parent': 'GR0344',  'parent_key': '3',  'livello': '1',  'posizione': '20',  'tipo_kit': '',  'funzione': {'codice': "if(this.input.LARGHEZZA > 450)$    pezzi = 8;$else$    pezzi = 6;$// testate su cassonetto + supporto cassonetto mobile$"} }, 
{  'key': '3-20',  'rifcode': '146428',  'parent': 'GR0344',  'parent_key': '3',  'livello': '1',  'posizione': '21',  'tipo_kit': '',  'funzione': {'codice': "//per supporto centrale cassonetto $if(this.input.LARGHEZZA > 450)$    pezzi = 1;$else$    pezzi = 0;  $"} }, 
{  'key': '3-21',  'rifcode': '146299',  'parent': 'GR0344',  'parent_key': '3',  'livello': '1',  'posizione': '22',  'tipo_kit': '',  'funzione': {'codice': "pezzi = 2;   $"} }, 
{  'key': '3-22',  'rifcode': '131399',  'parent': 'GR0344',  'parent_key': '3',  'livello': '1',  'posizione': '23',  'tipo_kit': '',  'funzione': {'codice': "  if((this.input.MODELLO == 'TENSE PLUS') || ((this.input.MODELLO == 'TENSE') && (this.input.VERSIONE_TENSE == 'ZIP')))$    pezzi = 2;$else$    pezzi = 0;    $"} }, 
{  'key': '3-23',  'rifcode': '140600',  'parent': 'GR0344',  'parent_key': '3',  'livello': '1',  'posizione': '24',  'tipo_kit': '',  'funzione': {'codice': "  if((this.input.MODELLO == 'TENSE PLUS') || ((this.input.MODELLO == 'TENSE') && (this.input.VERSIONE_TENSE == 'ZIP')))$    pezzi = 4;$else$    pezzi = 0;    $"} }, 
{  'key': '3-24',  'rifcode': '146436',  'parent': 'GR0344',  'parent_key': '3',  'livello': '1',  'posizione': '25',  'tipo_kit': '',  'funzione': {'codice': "  if((this.input.MODELLO == 'TENSE PLUS') || ((this.input.MODELLO == 'TENSE') && (this.input.VERSIONE_TENSE == 'ZIP')))$    pezzi = 4;$else$    pezzi = 0;    $"} }, 
{  'key': '3-25',  'rifcode': '101033',  'parent': 'GR0344',  'parent_key': '3',  'livello': '1',  'posizione': '26',  'tipo_kit': '',  'funzione': {'codice': "   if((this.input.MODELLO == 'TENSE PLUS') || ((this.input.MODELLO == 'TENSE') && (this.input.VERSIONE_TENSE == 'ZIP')))$    pezzi = 1;$else$    pezzi = 0;         $"} }, 
{  'key': '3-26',  'rifcode': '101032',  'parent': 'GR0344',  'parent_key': '3',  'livello': '1',  'posizione': '27',  'tipo_kit': '',  'funzione': {'codice': "  if((this.input.MODELLO == 'TENSE PLUS') || ((this.input.MODELLO == 'TENSE') && (this.input.VERSIONE_TENSE == 'ZIP')))$    pezzi = 1;$else$    pezzi = 0;       $"} }, 
{  'key': '3-27',  'rifcode': '010628',  'parent': 'GR0344',  'parent_key': '3',  'livello': '1',  'posizione': '28',  'tipo_kit': '',  'funzione': {'codice': "  if((this.input.MODELLO == 'TENSE PLUS') || ((this.input.MODELLO == 'TENSE') && (this.input.VERSIONE_TENSE == 'ZIP')))$    pezzi = 2;$else$    pezzi = 0;  $    $taglio = 3;    $"} }, 
{  'key': '3-28',  'rifcode': '220045',  'parent': 'GR0344',  'parent_key': '3',  'livello': '1',  'posizione': '29',  'tipo_kit': '',  'funzione': {'codice': "pezzi = 2; $taglio = 100;$$"} }, 
{  'key': '4',  'rifcode': 'GR0345',  'parent': '',  'parent_key': '',  'livello': '0',  'posizione': 'GR0345',  'tipo_kit': '6',  'funzione': {'codice': " //GRUPPO this.input.VOLANT$$if(this.input.VOLANT == 'YES')$    pezzi = 1;$else$    pezzi = 0;   $    $extra.inherit.ref = 'A1_A2';  $"} }, 
{  'key': '4-0',  'rifcode': '272400',  'parent': 'GR0345',  'parent_key': '4',  'livello': '1',  'posizione': '01',  'tipo_kit': '4',  'funzione': {'codice': "pezzi = 1;   $"} }, 
{  'key': '4-0-0',  'rifcode': '131403',  'parent': '272400',  'parent_key': '4-0',  'livello': '2',  'posizione': '01',  'tipo_kit': '',  'funzione': {'codice': "pezzi = 1;$"} }, 
{  'key': '4-0-1',  'rifcode': '131379',  'parent': '272400',  'parent_key': '4-0',  'livello': '2',  'posizione': '02',  'tipo_kit': '',  'funzione': {'codice': "pezzi = 4;   $"} }, 
{  'key': '4-0-2',  'rifcode': '111466',  'parent': '272400',  'parent_key': '4-0',  'livello': '2',  'posizione': '03',  'tipo_kit': '',  'funzione': {'codice': "pezzi = 4;   $"} }, 
{  'key': '4-0-3',  'rifcode': '122238',  'parent': '272400',  'parent_key': '4-0',  'livello': '2',  'posizione': '04',  'tipo_kit': '',  'funzione': {'codice': "pezzi = 2;   $"} }, 
{  'key': '4-0-4',  'rifcode': '160161',  'parent': '272400',  'parent_key': '4-0',  'livello': '2',  'posizione': '05',  'tipo_kit': '',  'funzione': {'codice': "pezzi = 2;   $"} }, 
{  'key': '4-0-5',  'rifcode': '146422',  'parent': '272400',  'parent_key': '4-0',  'livello': '2',  'posizione': '06',  'tipo_kit': '',  'funzione': {'codice': "pezzi = 2;   $"} }, 
{  'key': '4-0-6',  'rifcode': '122233',  'parent': '272400',  'parent_key': '4-0',  'livello': '2',  'posizione': '07',  'tipo_kit': '',  'funzione': {'codice': "pezzi = 1;   $"} }, 
{  'key': '4-0-7',  'rifcode': '146151',  'parent': '272400',  'parent_key': '4-0',  'livello': '2',  'posizione': '08',  'tipo_kit': '',  'funzione': {'codice': "pezzi = 6;   $"} }, 
{  'key': '4-0-8',  'rifcode': '146409',  'parent': '272400',  'parent_key': '4-0',  'livello': '2',  'posizione': '09',  'tipo_kit': '',  'funzione': {'codice': "pezzi = 2;   $"} }, 
{  'key': '4-0-9',  'rifcode': '140674',  'parent': '272400',  'parent_key': '4-0',  'livello': '2',  'posizione': '10',  'tipo_kit': '',  'funzione': {'codice': "pezzi = 4;   $"} }, 
{  'key': '4-0-10',  'rifcode': '110165',  'parent': '272400',  'parent_key': '4-0',  'livello': '2',  'posizione': '11',  'tipo_kit': '',  'funzione': {'codice': "pezzi = 1;   $"} }, 
{  'key': '4-0-11',  'rifcode': '110166',  'parent': '272400',  'parent_key': '4-0',  'livello': '2',  'posizione': '12',  'tipo_kit': '',  'funzione': {'codice': "pezzi = 1;   $"} }, 
{  'key': '4-0-12',  'rifcode': '146152',  'parent': '272400',  'parent_key': '4-0',  'livello': '2',  'posizione': '13',  'tipo_kit': '',  'funzione': {'codice': "pezzi = 2;   $"} }, 
{  'key': '4-0-13',  'rifcode': '140502',  'parent': '272400',  'parent_key': '4-0',  'livello': '2',  'posizione': '14',  'tipo_kit': '',  'funzione': {'codice': "pezzi = 2;   $"} }, 
{  'key': '4-0-14',  'rifcode': '131405',  'parent': '272400',  'parent_key': '4-0',  'livello': '2',  'posizione': '15',  'tipo_kit': '',  'funzione': {'codice': "pezzi = 1;$"} }, 
{  'key': '4-0-15',  'rifcode': '146436',  'parent': '272400',  'parent_key': '4-0',  'livello': '2',  'posizione': '16',  'tipo_kit': '',  'funzione': {'codice': "pezzi = 1;   $"} }, 
{  'key': '4-0-16',  'rifcode': '131404',  'parent': '272400',  'parent_key': '4-0',  'livello': '2',  'posizione': '17',  'tipo_kit': '',  'funzione': {'codice': "pezzi = 1;   $"} }, 
{  'key': '4-0-17',  'rifcode': '122234',  'parent': '272400',  'parent_key': '4-0',  'livello': '2',  'posizione': '18',  'tipo_kit': '',  'funzione': {'codice': "pezzi = 1;   $"} }, 
{  'key': '4-0-18',  'rifcode': '111096',  'parent': '272400',  'parent_key': '4-0',  'livello': '2',  'posizione': '19',  'tipo_kit': '',  'funzione': {'codice': "pezzi = 1;   $"} }, 
{  'key': '4-0-19',  'rifcode': '111097',  'parent': '272400',  'parent_key': '4-0',  'livello': '2',  'posizione': '20',  'tipo_kit': '',  'funzione': {'codice': "pezzi = 1;   $"} }, 
{  'key': '4-0-20',  'rifcode': '140856',  'parent': '272400',  'parent_key': '4-0',  'livello': '2',  'posizione': '21',  'tipo_kit': '',  'funzione': {'codice': "pezzi = 2;   $"} }, 
{  'key': '4-0-21',  'rifcode': '122269',  'parent': '272400',  'parent_key': '4-0',  'livello': '2',  'posizione': '22',  'tipo_kit': '',  'funzione': {'codice': "pezzi = 1;   $"} }, 
{  'key': '4-0-22',  'rifcode': '140769',  'parent': '272400',  'parent_key': '4-0',  'livello': '2',  'posizione': '23',  'tipo_kit': '',  'funzione': {'codice': "pezzi = 1;   $"} }, 
{  'key': '4-1',  'rifcode': '272181',  'parent': 'GR0345',  'parent_key': '4',  'livello': '1',  'posizione': '02',  'tipo_kit': '',  'funzione': {'codice': "pezzi = 1;$"} }, 
{  'key': '4-2',  'rifcode': '140706',  'parent': 'GR0345',  'parent_key': '4',  'livello': '1',  'posizione': '03',  'tipo_kit': '',  'funzione': {'codice': " pezzi = Math.ceil(this.extra_var.LARGHEZZA_VOLANT/100);  $"} }, 
{  'key': '4-3',  'rifcode': '210262',  'parent': 'GR0345',  'parent_key': '4',  'livello': '1',  'posizione': '04',  'tipo_kit': '',  'funzione': {'codice': "pezzi = 1;   $"} }, 
{  'key': '4-4',  'rifcode': '210263',  'parent': 'GR0345',  'parent_key': '4',  'livello': '1',  'posizione': '05',  'tipo_kit': '',  'funzione': {'codice': "pezzi = 1;$"} }, 
{  'key': '4-5',  'rifcode': '210353',  'parent': 'GR0345',  'parent_key': '4',  'livello': '1',  'posizione': '06',  'tipo_kit': '',  'funzione': {'codice': "pezzi = 1;   $"} }, 
{  'key': '4-6',  'rifcode': '272183',  'parent': 'GR0345',  'parent_key': '4',  'livello': '1',  'posizione': '07',  'tipo_kit': '',  'funzione': {'codice': "pezzi = 1;$"} }, 
{  'key': '4-7',  'rifcode': '111431',  'parent': 'GR0345',  'parent_key': '4',  'livello': '1',  'posizione': '08',  'tipo_kit': '',  'funzione': {'codice': "pezzi = 1;$"} }, 
{  'key': '4-8',  'rifcode': '010451',  'parent': 'GR0345',  'parent_key': '4',  'livello': '1',  'posizione': '09',  'tipo_kit': '',  'funzione': {'codice': "pezzi = 1;$taglio = this.extra_var.LARGHEZZA_VOLANT - 5;$"} }, 
{  'key': '4-9',  'rifcode': '111179',  'parent': 'GR0345',  'parent_key': '4',  'livello': '1',  'posizione': '10',  'tipo_kit': '',  'funzione': {'codice': "pezzi = 2;$"} }, 
{  'key': '4-10',  'rifcode': '090139',  'parent': 'GR0345',  'parent_key': '4',  'livello': '1',  'posizione': '11',  'tipo_kit': '',  'funzione': {'codice': "pezzi = Math.ceil(this.input.LARGHEZZA/100);$$"} }, 
{  'key': '4-11',  'rifcode': '320052',  'parent': 'GR0345',  'parent_key': '4',  'livello': '1',  'posizione': '12',  'tipo_kit': '',  'funzione': {'codice': "pezzi = 1;$"} }, 
{  'key': '4-12',  'rifcode': '010467',  'parent': 'GR0345',  'parent_key': '4',  'livello': '1',  'posizione': '13',  'tipo_kit': '',  'funzione': {'codice': " pezzi = 1;$taglio = this.extra_var.LARGHEZZA_VOLANT - 6;  $"} }, 
{  'key': '4-13',  'rifcode': '020069',  'parent': 'GR0345',  'parent_key': '4',  'livello': '1',  'posizione': '14',  'tipo_kit': '',  'funzione': {'codice': " pezzi = 2;$taglio = this.extra_var.LARGHEZZA_VOLANT - 0.9;  $"} }, 
{  'key': '4-14',  'rifcode': '010636',  'parent': 'GR0345',  'parent_key': '4',  'livello': '1',  'posizione': '15',  'tipo_kit': '',  'funzione': {'codice': "pezzi = 1;$taglio = this.extra_var.LARGHEZZA_VOLANT - 0.8;$"} }, 
{  'key': '4-15',  'rifcode': '010633',  'parent': 'GR0345',  'parent_key': '4',  'livello': '1',  'posizione': '16',  'tipo_kit': '',  'funzione': {'codice': " pezzi = 1;$taglio = this.extra_var.LARGHEZZA_VOLANT - 0.9;  $"} }, 
{  'key': '4-16',  'rifcode': 'TS_TELO',  'parent': 'GR0345',  'parent_key': '4',  'livello': '1',  'posizione': '17',  'tipo_kit': '',  'funzione': {'codice': " var vt = [$        [],$        []$    ];$    $var intestazione = new Array();$intestazione = ['Width (cm)','Projection (cm)'];    $vt[0][0]=this.extra_var.LARGHEZZA_TELO_VOLANT;$vt[0][1]=this.extra_var.SPORGENZA_TELO_VOLANT;$$pezzi = 1;$vettore = vt;$$vettore.splice(0, 0, intestazione);$$nota = 'Fabric Dimensions'; $"} }, 
{  'key': '5',  'rifcode': 'GR0346',  'parent': '',  'parent_key': '',  'livello': '0',  'posizione': 'GR0346D',  'tipo_kit': '6',  'funzione': {'codice': "  //GUIDA ZIP DX$$if((this.input.MODELLO == 'TENSE') && (this.input.VERSIONE_TENSE =='FREE'))$    pezzi = 0;$else$    pezzi = 1;$        $extra.inherit.ref = 'P2_A2';  $extra.inherit.lav = 'this.input.LED'; //foro per passaggio cavo strip this.input.LED guida$$$if(this.input.LATO_MOTORE=='Left')$ {$     if(this.input.iFR1_led=='Yes') $     extra.inherit._iFR1   = this.input.iFR1_pos; $     if(this.input.iFR2_led=='Yes')$     extra.inherit._iFR2   = this.input.iFR2_pos;$ }$ $ // passa l'info della presenza foro passaggio cavi this.input.LED frangitratta$  $"} }, 
{  'key': '5-0',  'rifcode': '020120',  'parent': 'GR0346',  'parent_key': '5',  'livello': '1',  'posizione': '01',  'tipo_kit': '',  'funzione': {'codice': " pezzi = 1;$//taglio = this.input.SPORGENZA - 23.8;$/*modificata in data 20/03/2025 per arrivare quasi in battuta sul cassonetto$    ed evitare che possa 'correre' da sola col movimento del telo*/$taglio = this.input.SPORGENZA - 21.9;$"} }, 
{  'key': '5-1',  'rifcode': '010609',  'parent': 'GR0346',  'parent_key': '5',  'livello': '1',  'posizione': '02',  'tipo_kit': '',  'funzione': {'codice': "pezzi = 1;$taglio = this.input.SPORGENZA - 23.8;$"} }, 
{  'key': '5-2',  'rifcode': '020095',  'parent': 'GR0346',  'parent_key': '5',  'livello': '1',  'posizione': '03',  'tipo_kit': '',  'funzione': {'codice': "if (this.input.LED_GUIDE == 'YES')$    pezzi = 1;$else$    pezzi = 2;$$taglio = this.input.SPORGENZA - 23.8;  $"} }, 
{  'key': '5-3',  'rifcode': '010635',  'parent': 'GR0346',  'parent_key': '5',  'livello': '1',  'posizione': '04',  'tipo_kit': '',  'funzione': {'codice': "   if (this.input.LED_GUIDE == 'YES')$    pezzi = 1;$else$    pezzi = 0;$    $taglio = this.input.SPORGENZA - 23.8 - 8;$      $"} }, 
{  'key': '6',  'rifcode': 'GR0346',  'parent': '',  'parent_key': '',  'livello': '0',  'posizione': 'GR0346S',  'tipo_kit': '6',  'funzione': {'codice': "  //GUIDA ZIP SX$$if((this.input.MODELLO == 'TENSE') && (this.input.VERSIONE_TENSE =='FREE'))$    pezzi = 0;$else$    pezzi = 1;    $    $extra.inherit.ref = 'P1_A1';  $extra.inherit.lav = 'this.input.LED'; //foro per passaggio cavo strip this.input.LED guida$$$if(this.input.LATO_MOTORE=='Right')$ {$     if(this.input.iFR1_led=='Yes') $     extra.inherit._iFR1   = this.input.iFR1_pos; $     if(this.input.iFR2_led=='Yes')$     extra.inherit._iFR2   = this.input.iFR2_pos;$ }$$ // passa l'info della presenza foro passaggio cavi this.input.LED frangitratta$$"} }, 
{  'key': '6-0',  'rifcode': '020120',  'parent': 'GR0346',  'parent_key': '6',  'livello': '1',  'posizione': '01',  'tipo_kit': '',  'funzione': {'codice': " pezzi = 1;$//taglio = this.input.SPORGENZA - 23.8;$/*modificata in data 20/03/2025 per arrivare quasi in battuta sul cassonetto$    ed evitare che possa 'correre' da sola col movimento del telo*/$taglio = this.input.SPORGENZA - 21.9;$"} }, 
{  'key': '6-1',  'rifcode': '010609',  'parent': 'GR0346',  'parent_key': '6',  'livello': '1',  'posizione': '02',  'tipo_kit': '',  'funzione': {'codice': "pezzi = 1;$taglio = this.input.SPORGENZA - 23.8;$"} }, 
{  'key': '6-2',  'rifcode': '020095',  'parent': 'GR0346',  'parent_key': '6',  'livello': '1',  'posizione': '03',  'tipo_kit': '',  'funzione': {'codice': "if (this.input.LED_GUIDE == 'YES')$    pezzi = 1;$else$    pezzi = 2;$$taglio = this.input.SPORGENZA - 23.8;  $"} }, 
{  'key': '6-3',  'rifcode': '010635',  'parent': 'GR0346',  'parent_key': '6',  'livello': '1',  'posizione': '04',  'tipo_kit': '',  'funzione': {'codice': "   if (this.input.LED_GUIDE == 'YES')$    pezzi = 1;$else$    pezzi = 0;$    $taglio = this.input.SPORGENZA - 23.8 - 8;$      $"} }, 
{  'key': '7',  'rifcode': 'GR0347',  'parent': '',  'parent_key': '',  'livello': '0',  'posizione': 'GR0347D',  'tipo_kit': '6',  'funzione': {'codice': "  // GUIDA NON ZIP DX$$if((this.input.MODELLO == 'TENSE') && (this.input.VERSIONE_TENSE =='FREE'))$    pezzi = 1;$else$    pezzi = 0;        $    $extra.inherit.ref = 'P2_A2';  $extra.inherit.lav = 'this.input.LED'; //foro per passaggio cavo strip this.input.LED guida$$$if(this.input.LATO_MOTORE=='Left')$ {$     if(this.input.iFR1_led=='Yes') $     extra.inherit._iFR1   = this.input.iFR1_pos; $     if(this.input.iFR2_led=='Yes')$     extra.inherit._iFR2   = this.input.iFR2_pos;$ }$$ // passa l'info della presenza foro passaggio cavi this.input.LED frangitratta$ $"} }, 
{  'key': '7-0',  'rifcode': '020095',  'parent': 'GR0347',  'parent_key': '7',  'livello': '1',  'posizione': '01',  'tipo_kit': '',  'funzione': {'codice': "pezzi = 1;$taglio = this.input.SPORGENZA - 23.8;$"} }, 
{  'key': '7-1',  'rifcode': '010611',  'parent': 'GR0347',  'parent_key': '7',  'livello': '1',  'posizione': '02',  'tipo_kit': '',  'funzione': {'codice': "pezzi = 1;$taglio = this.input.SPORGENZA - 23.8;$"} }, 
{  'key': '7-2',  'rifcode': '010635',  'parent': 'GR0347',  'parent_key': '7',  'livello': '1',  'posizione': '03',  'tipo_kit': '',  'funzione': {'codice': "  if (this.input.LED_GUIDE == 'YES')$    pezzi = 1;$else$    pezzi = 0;$    $taglio = this.input.SPORGENZA - 23.8 - 8;$    $"} }, 
{  'key': '8',  'rifcode': 'GR0347',  'parent': '',  'parent_key': '',  'livello': '0',  'posizione': 'GR0347S',  'tipo_kit': '6',  'funzione': {'codice': "  //GUIDA NON ZIP SX$$if((this.input.MODELLO == 'TENSE') && (this.input.VERSIONE_TENSE =='FREE'))$    pezzi = 1;$else$    pezzi = 0;         $    $extra.inherit.ref = 'P1_A1';  $extra.inherit.lav = 'this.input.LED'; //foro per passaggio cavo strip this.input.LED guida$$$if(this.input.LATO_MOTORE=='Right')$ {$     if(this.input.iFR1_led=='Yes') $     extra.inherit._iFR1   = this.input.iFR1_pos; $     if(this.input.iFR2_led=='Yes')$     extra.inherit._iFR2   = this.input.iFR2_pos;$ }$ // passa l'info della presenza foro passaggio cavi this.input.LED frangitratta$"} }, 
{  'key': '8-0',  'rifcode': '020095',  'parent': 'GR0347',  'parent_key': '8',  'livello': '1',  'posizione': '01',  'tipo_kit': '',  'funzione': {'codice': "pezzi = 1;$taglio = this.input.SPORGENZA - 23.8;$"} }, 
{  'key': '8-1',  'rifcode': '010611',  'parent': 'GR0347',  'parent_key': '8',  'livello': '1',  'posizione': '02',  'tipo_kit': '',  'funzione': {'codice': "pezzi = 1;$taglio = this.input.SPORGENZA - 23.8;$"} }, 
{  'key': '8-2',  'rifcode': '010635',  'parent': 'GR0347',  'parent_key': '8',  'livello': '1',  'posizione': '03',  'tipo_kit': '',  'funzione': {'codice': "  if (this.input.LED_GUIDE == 'YES')$    pezzi = 1;$else$    pezzi = 0;$    $taglio = this.input.SPORGENZA - 23.8 - 8;$    $"} }, 
{  'key': '9',  'rifcode': 'GR0357',  'parent': '',  'parent_key': '',  'livello': '0',  'posizione': 'GR0357',  'tipo_kit': '6',  'funzione': {'codice': "  //GRUPPO SUPPORTO A PARETE$$if((this.input.MODELLO == 'TENSE PLUS')&&(this.input.TIPO_SUPP_CASSONETTO=='WALL'))$    pezzi = 1;$else$    pezzi = 0;$    $extra.inherit.ref = 'P1_P2';$         $"} }, 
{  'key': '9-0',  'rifcode': '272349',  'parent': 'GR0357',  'parent_key': '9',  'livello': '1',  'posizione': '01',  'tipo_kit': '',  'funzione': {'codice': " pezzi = 1;  $"} }, 
{  'key': '9-1',  'rifcode': '130186',  'parent': 'GR0357',  'parent_key': '9',  'livello': '1',  'posizione': '02',  'tipo_kit': '',  'funzione': {'codice': " pezzi = 2;  $"} }, 
{  'key': '9-2',  'rifcode': '140707',  'parent': 'GR0357',  'parent_key': '9',  'livello': '1',  'posizione': '03',  'tipo_kit': '',  'funzione': {'codice': " pezzi = 4;  $"} }, 
{  'key': '10',  'rifcode': 'GR0358',  'parent': '',  'parent_key': '',  'livello': '0',  'posizione': 'GR0358',  'tipo_kit': '6',  'funzione': {'codice': "   // GRUPPO SUPPRTO A SOFFITTO$ if((this.input.MODELLO =='TENSE PLUS')&&(this.input.TIPO_SUPP_CASSONETTO=='CEILING'))$    switch (this.input.TIPO_ATT_SOFFITTO) $    {$        case 'STANDARD':$            pezzi = 1;$            break;$        case 'FIX POSITION':$            pezzi = 0;$            break;$    }$else$    pezzi = 0;$    $extra.inherit.ref = 'P1_P2';$        $"} }, 
{  'key': '10-0',  'rifcode': '272350',  'parent': 'GR0358',  'parent_key': '10',  'livello': '1',  'posizione': '01',  'tipo_kit': '',  'funzione': {'codice': " pezzi = 2;  $"} }, 
{  'key': '10-1',  'rifcode': '272349',  'parent': 'GR0358',  'parent_key': '10',  'livello': '1',  'posizione': '02',  'tipo_kit': '',  'funzione': {'codice': "pezzi = 1;$"} }, 
{  'key': '10-2',  'rifcode': '130186',  'parent': 'GR0358',  'parent_key': '10',  'livello': '1',  'posizione': '03',  'tipo_kit': '',  'funzione': {'codice': " pezzi = 2;  $"} }, 
{  'key': '10-3',  'rifcode': '140707',  'parent': 'GR0358',  'parent_key': '10',  'livello': '1',  'posizione': '04',  'tipo_kit': '',  'funzione': {'codice': " pezzi = 4;  $"} }, 
{  'key': '11',  'rifcode': 'GR0360',  'parent': '',  'parent_key': '',  'livello': '0',  'posizione': 'GR0360',  'tipo_kit': '6',  'funzione': {'codice': " //GRUPPO COPPIA SNODO GAMBA SINGOLA$$ if(this.input.MODELLO == 'TENSE PLUS')$    if(this.input.ACCOPPIAMENTO=='NO')$        pezzi = 1;$    else$        switch (this.input.TIPO_ACCOPPIAMENTO) $        {$            case 'MAIN':$                pezzi = 1;$                break;$            case 'CENTRAL':$                pezzi = 0;$                break;$            case 'LATERAL':$                pezzi = 0;$                break;$        }$else$    pezzi = 0;  $    $  $"} }, 
{  'key': '11-0',  'rifcode': '272351',  'parent': 'GR0360',  'parent_key': '11',  'livello': '1',  'posizione': '01',  'tipo_kit': '',  'funzione': {'codice': "pezzi = 1;$"} }, 
{  'key': '11-1',  'rifcode': '272360',  'parent': 'GR0360',  'parent_key': '11',  'livello': '1',  'posizione': '02',  'tipo_kit': '',  'funzione': {'codice': " pezzi = 1;  $"} }, 
{  'key': '12',  'rifcode': 'GR0361',  'parent': '',  'parent_key': '',  'livello': '0',  'posizione': 'GR0361',  'tipo_kit': '6',  'funzione': {'codice': "  //SNODO SINGOLO GAMBA ACCOPPIATO$if(this.input.MODELLO == 'TENSE PLUS')$    if(this.input.ACCOPPIAMENTO=='NO')$        pezzi = 0;$    else$        switch (this.input.TIPO_ACCOPPIAMENTO) $        {$            case 'MAIN':$                pezzi = 0;$                break;$            case 'CENTRAL':$                pezzi = 1;$                break;$            case 'LATERAL':$                pezzi = 1;$                break;$        }$else$    pezzi = 0;   $"} }, 
{  'key': '12-0',  'rifcode': '272352',  'parent': 'GR0361',  'parent_key': '12',  'livello': '1',  'posizione': '01',  'tipo_kit': '',  'funzione': {'codice': "pezzi = 1;$"} }, 
{  'key': '12-1',  'rifcode': '272360',  'parent': 'GR0361',  'parent_key': '12',  'livello': '1',  'posizione': '02',  'tipo_kit': '',  'funzione': {'codice': " pezzi = 1;  $"} }, 
{  'key': '13',  'rifcode': 'GR0362',  'parent': '',  'parent_key': '',  'livello': '0',  'posizione': 'GR0362A',  'tipo_kit': '6',  'funzione': {'codice': " //FRANGITRATTA OP2$pezzi = this.extra_var.oFR2;  $extra.inherit.ref = 'FR2';$$extra.inherit._led   = this.input.iFR2_led=='Yes'?1:0; $extra.inherit._pos   = this.input.iFR2_pos;     $"} }, 
{  'key': '13-0',  'rifcode': '010618',  'parent': 'GR0362',  'parent_key': '13',  'livello': '1',  'posizione': '01',  'tipo_kit': '',  'funzione': {'codice': " pezzi = 1;$$taglio = this.input.LARGHEZZA - 5.4;  $"} }, 
{  'key': '13-1',  'rifcode': '272353',  'parent': 'GR0362',  'parent_key': '13',  'livello': '1',  'posizione': '02',  'tipo_kit': '',  'funzione': {'codice': "pezzi = 1;$"} }, 
{  'key': '13-2',  'rifcode': '272354',  'parent': 'GR0362',  'parent_key': '13',  'livello': '1',  'posizione': '03',  'tipo_kit': '',  'funzione': {'codice': "pezzi = 1;   $"} }, 
{  'key': '13-3',  'rifcode': '111465',  'parent': 'GR0362',  'parent_key': '13',  'livello': '1',  'posizione': '04',  'tipo_kit': '',  'funzione': {'codice': " pezzi = Math.ceil(this.input.LARGHEZZA/120)-1;  $"} }, 
{  'key': '14',  'rifcode': 'GR0362',  'parent': '',  'parent_key': '',  'livello': '0',  'posizione': 'GR0362S',  'tipo_kit': '6',  'funzione': {'codice': " //FRANGITRATTA STANDARD o FRANGITRATTA OP1$pezzi = this.extra_var.oFR1;  $extra.inherit.ref = 'FR1';$$$extra.inherit._led   = this.input.iFR1_led=='Yes'?1:0; $extra.inherit._pos   = this.input.iFR1_pos;            $"} }, 
{  'key': '14-0',  'rifcode': '010618',  'parent': 'GR0362',  'parent_key': '14',  'livello': '1',  'posizione': '01',  'tipo_kit': '',  'funzione': {'codice': " pezzi = 1;$$taglio = this.input.LARGHEZZA - 5.4;  $"} }, 
{  'key': '14-1',  'rifcode': '272353',  'parent': 'GR0362',  'parent_key': '14',  'livello': '1',  'posizione': '02',  'tipo_kit': '',  'funzione': {'codice': "pezzi = 1;$"} }, 
{  'key': '14-2',  'rifcode': '272354',  'parent': 'GR0362',  'parent_key': '14',  'livello': '1',  'posizione': '03',  'tipo_kit': '',  'funzione': {'codice': "pezzi = 1;   $"} }, 
{  'key': '14-3',  'rifcode': '111465',  'parent': 'GR0362',  'parent_key': '14',  'livello': '1',  'posizione': '04',  'tipo_kit': '',  'funzione': {'codice': " pezzi = Math.ceil(this.input.LARGHEZZA/120)-1;  $"} }, 
{  'key': '15',  'rifcode': 'GR0363',  'parent': '',  'parent_key': '',  'livello': '0',  'posizione': 'GR0363',  'tipo_kit': '6',  'funzione': {'codice': "  // this.input.TETTUCCIO$$if((this.input.MODELLO=='TENSE PLUS')&&(this.input.TIPO_SUPP_CASSONETTO=='WALL')&&(this.input.TETTUCCIO=='YES' ))$    pezzi = 1;$else$    pezzi = 0;    $    $extra.inherit.ref = 'P1_P2';    $"} }, 
{  'key': '15-0',  'rifcode': '010616',  'parent': 'GR0363',  'parent_key': '15',  'livello': '1',  'posizione': '01',  'tipo_kit': '',  'funzione': {'codice': "pezzi = 1;$taglio = this.input.LARGHEZZA - 0.1;$"} }, 
{  'key': '15-1',  'rifcode': '020117',  'parent': 'GR0363',  'parent_key': '15',  'livello': '1',  'posizione': '02',  'tipo_kit': '',  'funzione': {'codice': "pezzi = 1;$taglio = this.input.LARGHEZZA - 0.1;$"} }, 
{  'key': '15-2',  'rifcode': '020032',  'parent': 'GR0363',  'parent_key': '15',  'livello': '1',  'posizione': '03',  'tipo_kit': '',  'funzione': {'codice': "pezzi = 1;$taglio = this.input.LARGHEZZA - 0.1;$"} }, 
{  'key': '15-3',  'rifcode': '122246',  'parent': 'GR0363',  'parent_key': '15',  'livello': '1',  'posizione': '04',  'tipo_kit': '',  'funzione': {'codice': "pezzi = 2;$"} }, 
{  'key': '15-4',  'rifcode': '141952',  'parent': 'GR0363',  'parent_key': '15',  'livello': '1',  'posizione': '05',  'tipo_kit': '',  'funzione': {'codice': "pezzi = 4;$"} }, 
{  'key': '15-5',  'rifcode': '272347',  'parent': 'GR0363',  'parent_key': '15',  'livello': '1',  'posizione': '06',  'tipo_kit': '',  'funzione': {'codice': "pezzi = 1;   $"} }, 
{  'key': '15-6',  'rifcode': '272359',  'parent': 'GR0363',  'parent_key': '15',  'livello': '1',  'posizione': '07',  'tipo_kit': '',  'funzione': {'codice': " if(this.input.LARGHEZZA > 400)$pezzi = 1;$else$pezzi = 0;  $"} }, 
{  'key': '16',  'rifcode': 'GR0364',  'parent': '',  'parent_key': '',  'livello': '0',  'posizione': 'GR0364D',  'tipo_kit': '6',  'funzione': {'codice': "     //SUPPORTO GUIDA DX APPESO STD - solo granchietto + piastrino$var counter = 0;    $if(this.input.ACCOPPIAMENTO=='NO')$        counter = 1;$else$    switch (this.input.TIPO_ACCOPPIAMENTO) {$        case 'MAIN':$            counter = 0;$            break;$        case 'CENTRAL':$            counter = 0;$            break;$        case 'LATERAL':$            counter = 1;$            break;$    }$if((this.input.MODELLO=='TENSE')&&(this.extra_var.TIPOLOGIA_SUPPORTO_GUIDA==10))$    pezzi = (this.extra_var.SUPPORTI_GUIDA + this.input.N_SUPP_AGGIUNTIVI) * counter;$else$    pezzi = 0; $    $extra.inherit.ref = 'P2_A2';$          $"} }, 
{  'key': '16-0',  'rifcode': '272357',  'parent': 'GR0364',  'parent_key': '16',  'livello': '1',  'posizione': '01',  'tipo_kit': '',  'funzione': {'codice': "pezzi = 1;  $"} }, 
{  'key': '16-1',  'rifcode': '131385',  'parent': 'GR0364',  'parent_key': '16',  'livello': '1',  'posizione': '02',  'tipo_kit': '',  'funzione': {'codice': "pezzi = 1;$"} }, 
{  'key': '16-2',  'rifcode': '140612',  'parent': 'GR0364',  'parent_key': '16',  'livello': '1',  'posizione': '03',  'tipo_kit': '',  'funzione': {'codice': " pezzi = 2;  $"} }, 
{  'key': '16-3',  'rifcode': '140485',  'parent': 'GR0364',  'parent_key': '16',  'livello': '1',  'posizione': '04',  'tipo_kit': '',  'funzione': {'codice': "pezzi = 2;$"} }, 
{  'key': '16-4',  'rifcode': '140522',  'parent': 'GR0364',  'parent_key': '16',  'livello': '1',  'posizione': '05',  'tipo_kit': '',  'funzione': {'codice': " pezzi = 2;  $"} }, 
{  'key': '17',  'rifcode': 'GR0364',  'parent': '',  'parent_key': '',  'livello': '0',  'posizione': 'GR0364S',  'tipo_kit': '6',  'funzione': {'codice': "    //SUPPORTO GUIDA SX APPESO STD - solo granchietto + piastrino$var counter = 0;    $if(this.input.ACCOPPIAMENTO=='NO')$        counter = 1;$else$    switch (this.input.TIPO_ACCOPPIAMENTO) {$        case 'MAIN':$            counter = 1;$            break;$        case 'CENTRAL':$            counter = 0;$            break;$        case 'LATERAL':$            counter = 0;$            break;$    }$if((this.input.MODELLO=='TENSE')&&(this.extra_var.TIPOLOGIA_SUPPORTO_GUIDA==10))$    pezzi = (this.extra_var.SUPPORTI_GUIDA + this.input.N_SUPP_AGGIUNTIVI) * counter;$else$    pezzi = 0;     $    $extra.inherit.ref = 'P1_A1';$    $"} }, 
{  'key': '17-0',  'rifcode': '272357',  'parent': 'GR0364',  'parent_key': '17',  'livello': '1',  'posizione': '01',  'tipo_kit': '',  'funzione': {'codice': "pezzi = 1;  $"} }, 
{  'key': '17-1',  'rifcode': '131385',  'parent': 'GR0364',  'parent_key': '17',  'livello': '1',  'posizione': '02',  'tipo_kit': '',  'funzione': {'codice': "pezzi = 1;$"} }, 
{  'key': '17-2',  'rifcode': '140612',  'parent': 'GR0364',  'parent_key': '17',  'livello': '1',  'posizione': '03',  'tipo_kit': '',  'funzione': {'codice': " pezzi = 2;  $"} }, 
{  'key': '17-3',  'rifcode': '140485',  'parent': 'GR0364',  'parent_key': '17',  'livello': '1',  'posizione': '04',  'tipo_kit': '',  'funzione': {'codice': "pezzi = 2;$"} }, 
{  'key': '17-4',  'rifcode': '140522',  'parent': 'GR0364',  'parent_key': '17',  'livello': '1',  'posizione': '05',  'tipo_kit': '',  'funzione': {'codice': " pezzi = 2;  $"} }, 
{  'key': '18',  'rifcode': 'GR0365D',  'parent': '',  'parent_key': '',  'livello': '0',  'posizione': 'GR0365D',  'tipo_kit': '6',  'funzione': {'codice': "   //SUPPORTO GUIDA DX APPOGGIATO STD$var counter = 0;    $if(this.input.ACCOPPIAMENTO=='NO')$        counter = 1;$else$    switch (this.input.TIPO_ACCOPPIAMENTO) {$        case 'MAIN':$            counter = 0;$            break;$        case 'CENTRAL':$            counter = 0;$            break;$        case 'LATERAL':$            counter = 1;$            break;$    }$if((this.input.MODELLO=='TENSE')&&(this.extra_var.TIPOLOGIA_SUPPORTO_GUIDA==15))$    pezzi = (this.extra_var.SUPPORTI_GUIDA + this.input.N_SUPP_AGGIUNTIVI) * counter;$else$    pezzi = 0;     $    $extra.inherit.ref = 'P2_A2';$  $"} }, 
{  'key': '18-0',  'rifcode': 'GR0365B',  'parent': 'GR0365D',  'parent_key': '18',  'livello': '1',  'posizione': '01',  'tipo_kit': '6',  'funzione': {'codice': "pezzi = 1;$"} }, 
{  'key': '18-0-0',  'rifcode': '272357',  'parent': 'GR0365B',  'parent_key': '18-0',  'livello': '2',  'posizione': '01',  'tipo_kit': '',  'funzione': {'codice': "pezzi = 1;$$"} }, 
{  'key': '18-0-1',  'rifcode': '131385',  'parent': 'GR0365B',  'parent_key': '18-0',  'livello': '2',  'posizione': '02',  'tipo_kit': '',  'funzione': {'codice': "pezzi = 1;$"} }, 
{  'key': '18-0-2',  'rifcode': '146144',  'parent': 'GR0365B',  'parent_key': '18-0',  'livello': '2',  'posizione': '03',  'tipo_kit': '',  'funzione': {'codice': "pezzi = 2;$"} }, 
{  'key': '18-0-3',  'rifcode': '146178',  'parent': 'GR0365B',  'parent_key': '18-0',  'livello': '2',  'posizione': '04',  'tipo_kit': '',  'funzione': {'codice': " pezzi = 2;  $"} }, 
{  'key': '18-1',  'rifcode': '010344',  'parent': 'GR0365D',  'parent_key': '18',  'livello': '1',  'posizione': '05',  'tipo_kit': '',  'funzione': {'codice': "pezzi = 1;$taglio = this.input.ALTEZZA_SUPP_GUIDA_DX;    $"} }, 
{  'key': '19',  'rifcode': 'GR0365S',  'parent': '',  'parent_key': '',  'livello': '0',  'posizione': 'GR0365S',  'tipo_kit': '6',  'funzione': {'codice': "   //SUPPORTO GUIDA SX APPOGGIATO STD$var counter = 0;    $if(this.input.ACCOPPIAMENTO=='NO')$        counter = 1;$else$    switch (this.input.TIPO_ACCOPPIAMENTO) {$        case 'MAIN':$            counter = 1;$            break;$        case 'CENTRAL':$            counter = 0;$            break;$        case 'LATERAL':$            counter = 0;$            break;$    }$if((this.input.MODELLO=='TENSE')&&(this.extra_var.TIPOLOGIA_SUPPORTO_GUIDA==15))$    pezzi = (this.extra_var.SUPPORTI_GUIDA + this.input.N_SUPP_AGGIUNTIVI) * counter;$else$    pezzi = 0;     $    $extra.inherit.ref = 'P1_A1';    $      $"} }, 
{  'key': '19-0',  'rifcode': 'GR0365B',  'parent': 'GR0365S',  'parent_key': '19',  'livello': '1',  'posizione': '01',  'tipo_kit': '6',  'funzione': {'codice': "pezzi = 1;$"} }, 
{  'key': '19-0-0',  'rifcode': '272357',  'parent': 'GR0365B',  'parent_key': '19-0',  'livello': '2',  'posizione': '01',  'tipo_kit': '',  'funzione': {'codice': "pezzi = 1;$$"} }, 
{  'key': '19-0-1',  'rifcode': '131385',  'parent': 'GR0365B',  'parent_key': '19-0',  'livello': '2',  'posizione': '02',  'tipo_kit': '',  'funzione': {'codice': "pezzi = 1;$"} }, 
{  'key': '19-0-2',  'rifcode': '146144',  'parent': 'GR0365B',  'parent_key': '19-0',  'livello': '2',  'posizione': '03',  'tipo_kit': '',  'funzione': {'codice': "pezzi = 2;$"} }, 
{  'key': '19-0-3',  'rifcode': '146178',  'parent': 'GR0365B',  'parent_key': '19-0',  'livello': '2',  'posizione': '04',  'tipo_kit': '',  'funzione': {'codice': " pezzi = 2;  $"} }, 
{  'key': '19-1',  'rifcode': '010344',  'parent': 'GR0365S',  'parent_key': '19',  'livello': '1',  'posizione': '05',  'tipo_kit': '',  'funzione': {'codice': "pezzi = 1;$taglio = this.input.ALTEZZA_SUPP_GUIDA_SX;    $"} }, 
{  'key': '20',  'rifcode': 'GR0366',  'parent': '',  'parent_key': '',  'livello': '0',  'posizione': 'GR0366D',  'tipo_kit': '6',  'funzione': {'codice': "   //SUPPORTO GUIDA DX APPESO LATERALE$var counter = 0;    $if(this.input.ACCOPPIAMENTO=='NO')$        counter = 1;$else$    switch (this.input.TIPO_ACCOPPIAMENTO) {$        case 'MAIN':$            counter = 0;$            break;$        case 'CENTRAL':$            counter = 0;$            break;$        case 'LATERAL':$            counter = 1;$            break;$    }$if((this.input.MODELLO=='TENSE')&&(this.extra_var.TIPOLOGIA_SUPPORTO_GUIDA==14))$    pezzi = (this.extra_var.SUPPORTI_GUIDA + this.input.N_SUPP_AGGIUNTIVI) * counter;$else$    pezzi = 0;   $    $extra.inherit.ref = 'P2_A2';    $  $"} }, 
{  'key': '20-0',  'rifcode': '272357',  'parent': 'GR0366',  'parent_key': '20',  'livello': '1',  'posizione': '01',  'tipo_kit': '',  'funzione': {'codice': "pezzi = 1;$"} }, 
{  'key': '20-1',  'rifcode': '131386',  'parent': 'GR0366',  'parent_key': '20',  'livello': '1',  'posizione': '02',  'tipo_kit': '',  'funzione': {'codice': "pezzi = 1;$"} }, 
{  'key': '20-2',  'rifcode': '140709',  'parent': 'GR0366',  'parent_key': '20',  'livello': '1',  'posizione': '03',  'tipo_kit': '',  'funzione': {'codice': " pezzi = 2;  $"} }, 
{  'key': '20-3',  'rifcode': '140522',  'parent': 'GR0366',  'parent_key': '20',  'livello': '1',  'posizione': '04',  'tipo_kit': '',  'funzione': {'codice': "pezzi = 2;$"} }, 
{  'key': '20-4',  'rifcode': '140485',  'parent': 'GR0366',  'parent_key': '20',  'livello': '1',  'posizione': '05',  'tipo_kit': '',  'funzione': {'codice': "pezzi = 2;$"} }, 
{  'key': '21',  'rifcode': 'GR0366',  'parent': '',  'parent_key': '',  'livello': '0',  'posizione': 'GR0366S',  'tipo_kit': '6',  'funzione': {'codice': "   //SUPPORTO GUIDA SX APPESO LATERALE$var counter = 0;    $if(this.input.ACCOPPIAMENTO=='NO')$        counter = 1;$else$    switch (this.input.TIPO_ACCOPPIAMENTO) {$        case 'MAIN':$            counter = 1;$            break;$        case 'CENTRAL':$            counter = 0;$            break;$        case 'LATERAL':$            counter = 0;$            break;$    }$if((this.input.MODELLO=='TENSE')&&(this.extra_var.TIPOLOGIA_SUPPORTO_GUIDA==14))$    pezzi = (this.extra_var.SUPPORTI_GUIDA + this.input.N_SUPP_AGGIUNTIVI) * counter;$else$    pezzi = 0;     $    $extra.inherit.ref = 'P1_A1';    $      $"} }, 
{  'key': '21-0',  'rifcode': '272357',  'parent': 'GR0366',  'parent_key': '21',  'livello': '1',  'posizione': '01',  'tipo_kit': '',  'funzione': {'codice': "pezzi = 1;$"} }, 
{  'key': '21-1',  'rifcode': '131386',  'parent': 'GR0366',  'parent_key': '21',  'livello': '1',  'posizione': '02',  'tipo_kit': '',  'funzione': {'codice': "pezzi = 1;$"} }, 
{  'key': '21-2',  'rifcode': '140709',  'parent': 'GR0366',  'parent_key': '21',  'livello': '1',  'posizione': '03',  'tipo_kit': '',  'funzione': {'codice': " pezzi = 2;  $"} }, 
{  'key': '21-3',  'rifcode': '140522',  'parent': 'GR0366',  'parent_key': '21',  'livello': '1',  'posizione': '04',  'tipo_kit': '',  'funzione': {'codice': "pezzi = 2;$"} }, 
{  'key': '21-4',  'rifcode': '140485',  'parent': 'GR0366',  'parent_key': '21',  'livello': '1',  'posizione': '05',  'tipo_kit': '',  'funzione': {'codice': "pezzi = 2;$"} }, 
{  'key': '22',  'rifcode': 'GR0367D',  'parent': '',  'parent_key': '',  'livello': '0',  'posizione': 'GR0367D',  'tipo_kit': '6',  'funzione': {'codice': "    //SUPPORTO GUIDA DX APPOGGIATO LATERALE$  $// PREVEDERE H SUPPORTO DX - H SUPP SX  $  $var counter = 0;    $if(this.input.ACCOPPIAMENTO=='NO')$        counter = 1;$else$    switch (this.input.TIPO_ACCOPPIAMENTO) {$        case 'MAIN':$            counter = 0;$            break;$        case 'CENTRAL':$            counter = 0;$            break;$        case 'LATERAL':$            counter = 1;$            break;$    }$if((this.input.MODELLO=='TENSE')&&(this.extra_var.TIPOLOGIA_SUPPORTO_GUIDA==21))$    pezzi = (this.extra_var.SUPPORTI_GUIDA + this.input.N_SUPP_AGGIUNTIVI) * counter;$else$    pezzi = 0;       $    $extra.inherit.ref = 'P2_A2';    $      $"} }, 
{  'key': '22-0',  'rifcode': 'GR0367B',  'parent': 'GR0367D',  'parent_key': '22',  'livello': '1',  'posizione': '00',  'tipo_kit': '6',  'funzione': {'codice': "pezzi = 1;$"} }, 
{  'key': '22-0-0',  'rifcode': '272357',  'parent': 'GR0367B',  'parent_key': '22-0',  'livello': '2',  'posizione': '01',  'tipo_kit': '',  'funzione': {'codice': "pezzi = 1;$"} }, 
{  'key': '22-0-1',  'rifcode': '131386',  'parent': 'GR0367B',  'parent_key': '22-0',  'livello': '2',  'posizione': '02',  'tipo_kit': '',  'funzione': {'codice': "pezzi = 1;$"} }, 
{  'key': '22-0-2',  'rifcode': '140606',  'parent': 'GR0367B',  'parent_key': '22-0',  'livello': '2',  'posizione': '03',  'tipo_kit': '',  'funzione': {'codice': " pezzi = 1  ;$"} }, 
{  'key': '22-0-3',  'rifcode': '146178',  'parent': 'GR0367B',  'parent_key': '22-0',  'livello': '2',  'posizione': '04',  'tipo_kit': '',  'funzione': {'codice': " pezzi = 4;  $"} }, 
{  'key': '22-1',  'rifcode': '010344',  'parent': 'GR0367D',  'parent_key': '22',  'livello': '1',  'posizione': '05',  'tipo_kit': '',  'funzione': {'codice': "  pezzi = 1;$taglio = this.input.ALTEZZA_SUPP_GUIDA_DX;    $"} }, 
{  'key': '23',  'rifcode': 'GR0367S',  'parent': '',  'parent_key': '',  'livello': '0',  'posizione': 'GR0367S',  'tipo_kit': '6',  'funzione': {'codice': "   //SUPPORTO GUIDA SX APPOGGIATO LATERALE$var counter = 0;    $if(this.input.ACCOPPIAMENTO=='NO')$        counter = 1;$else$    switch (this.input.TIPO_ACCOPPIAMENTO) {$        case 'MAIN':$            counter = 1;$            break;$        case 'CENTRAL':$            counter = 0;$            break;$        case 'LATERAL':$            counter = 0;$            break;$    }$if((this.input.MODELLO=='TENSE')&&(this.extra_var.TIPOLOGIA_SUPPORTO_GUIDA==21))$    pezzi = (this.extra_var.SUPPORTI_GUIDA + this.input.N_SUPP_AGGIUNTIVI) * counter;$else$    pezzi = 0;   $    $extra.inherit.ref = 'P1_A1';    $      $"} }, 
{  'key': '23-0',  'rifcode': 'GR0367B',  'parent': 'GR0367S',  'parent_key': '23',  'livello': '1',  'posizione': '00',  'tipo_kit': '6',  'funzione': {'codice': "pezzi = 1;$"} }, 
{  'key': '23-0-0',  'rifcode': '272357',  'parent': 'GR0367B',  'parent_key': '23-0',  'livello': '2',  'posizione': '01',  'tipo_kit': '',  'funzione': {'codice': "pezzi = 1;$"} }, 
{  'key': '23-0-1',  'rifcode': '131386',  'parent': 'GR0367B',  'parent_key': '23-0',  'livello': '2',  'posizione': '02',  'tipo_kit': '',  'funzione': {'codice': "pezzi = 1;$"} }, 
{  'key': '23-0-2',  'rifcode': '140606',  'parent': 'GR0367B',  'parent_key': '23-0',  'livello': '2',  'posizione': '03',  'tipo_kit': '',  'funzione': {'codice': " pezzi = 1  ;$"} }, 
{  'key': '23-0-3',  'rifcode': '146178',  'parent': 'GR0367B',  'parent_key': '23-0',  'livello': '2',  'posizione': '04',  'tipo_kit': '',  'funzione': {'codice': " pezzi = 4;  $"} }, 
{  'key': '23-1',  'rifcode': '010344',  'parent': 'GR0367S',  'parent_key': '23',  'livello': '1',  'posizione': '05',  'tipo_kit': '',  'funzione': {'codice': "   pezzi = 1;$taglio = this.input.ALTEZZA_SUPP_GUIDA_SX;      $"} }, 
{  'key': '24',  'rifcode': 'GR0368',  'parent': '',  'parent_key': '',  'livello': '0',  'posizione': 'GR0368D',  'tipo_kit': '6',  'funzione': {'codice': "   //SUPPORTO GUIDA DX APPESO DISALLINEATO$var counter = 0;    $if(this.input.ACCOPPIAMENTO=='NO')$        counter = 1;$else$    switch (this.input.TIPO_ACCOPPIAMENTO) {$        case 'MAIN':$            counter = 0;$            break;$        case 'CENTRAL':$            counter = 0;$            break;$        case 'LATERAL':$            counter = 1;$            break;$    }$if((this.input.MODELLO=='TENSE')&&(this.extra_var.TIPOLOGIA_SUPPORTO_GUIDA==22))$    pezzi = (this.extra_var.SUPPORTI_GUIDA + this.input.N_SUPP_AGGIUNTIVI) * counter;$else$    pezzi = 0;     $    $extra.inherit.ref = 'P2_A2';    $      $"} }, 
{  'key': '24-0',  'rifcode': '272357',  'parent': 'GR0368',  'parent_key': '24',  'livello': '1',  'posizione': '01',  'tipo_kit': '',  'funzione': {'codice': "pezzi = 1;$"} }, 
{  'key': '24-1',  'rifcode': '131387',  'parent': 'GR0368',  'parent_key': '24',  'livello': '1',  'posizione': '02',  'tipo_kit': '',  'funzione': {'codice': "pezzi = 1;$"} }, 
{  'key': '24-2',  'rifcode': '140612',  'parent': 'GR0368',  'parent_key': '24',  'livello': '1',  'posizione': '03',  'tipo_kit': '',  'funzione': {'codice': " pezzi = 2;  $"} }, 
{  'key': '24-3',  'rifcode': '140485',  'parent': 'GR0368',  'parent_key': '24',  'livello': '1',  'posizione': '04',  'tipo_kit': '',  'funzione': {'codice': "pezzi = 2;$"} }, 
{  'key': '24-4',  'rifcode': '140522',  'parent': 'GR0368',  'parent_key': '24',  'livello': '1',  'posizione': '05',  'tipo_kit': '',  'funzione': {'codice': "pezzi = 2;$"} }, 
{  'key': '25',  'rifcode': 'GR0368',  'parent': '',  'parent_key': '',  'livello': '0',  'posizione': 'GR0368S',  'tipo_kit': '6',  'funzione': {'codice': "   //SUPPORTO GUIDA SX APPESO DISALLINEATO$var counter = 0;    $if(this.input.ACCOPPIAMENTO=='NO')$        counter = 1;$else$    switch (this.input.TIPO_ACCOPPIAMENTO) {$        case 'MAIN':$            counter = 1;$            break;$        case 'CENTRAL':$            counter = 0;$            break;$        case 'LATERAL':$            counter = 0;$            break;$    }$if((this.input.MODELLO=='TENSE')&&(this.extra_var.TIPOLOGIA_SUPPORTO_GUIDA==22))$    pezzi = (this.extra_var.SUPPORTI_GUIDA + this.input.N_SUPP_AGGIUNTIVI) * counter;$else$    pezzi = 0;     $    $extra.inherit.ref = 'P1_A1';    $      $"} }, 
{  'key': '25-0',  'rifcode': '272357',  'parent': 'GR0368',  'parent_key': '25',  'livello': '1',  'posizione': '01',  'tipo_kit': '',  'funzione': {'codice': "pezzi = 1;$"} }, 
{  'key': '25-1',  'rifcode': '131387',  'parent': 'GR0368',  'parent_key': '25',  'livello': '1',  'posizione': '02',  'tipo_kit': '',  'funzione': {'codice': "pezzi = 1;$"} }, 
{  'key': '25-2',  'rifcode': '140612',  'parent': 'GR0368',  'parent_key': '25',  'livello': '1',  'posizione': '03',  'tipo_kit': '',  'funzione': {'codice': " pezzi = 2;  $"} }, 
{  'key': '25-3',  'rifcode': '140485',  'parent': 'GR0368',  'parent_key': '25',  'livello': '1',  'posizione': '04',  'tipo_kit': '',  'funzione': {'codice': "pezzi = 2;$"} }, 
{  'key': '25-4',  'rifcode': '140522',  'parent': 'GR0368',  'parent_key': '25',  'livello': '1',  'posizione': '05',  'tipo_kit': '',  'funzione': {'codice': "pezzi = 2;$"} }, 
{  'key': '26',  'rifcode': 'GR0369D',  'parent': '',  'parent_key': '',  'livello': '0',  'posizione': 'GR0369D',  'tipo_kit': '6',  'funzione': {'codice': "    //SUPPORTO GUIDA DX APPOGGIATO DISALLINEATO$  $  // H SUPP DX - H SUPP SX$  $var counter = 0;    $if(this.input.ACCOPPIAMENTO=='NO')$        counter = 1;$else$    switch (this.input.TIPO_ACCOPPIAMENTO) {$        case 'MAIN':$            counter = 0;$            break;$        case 'CENTRAL':$            counter = 0;$            break;$        case 'LATERAL':$            counter = 1;$            break;$    }$if((this.input.MODELLO=='TENSE')&&(this.extra_var.TIPOLOGIA_SUPPORTO_GUIDA==33))$    pezzi = (this.extra_var.SUPPORTI_GUIDA + this.input.N_SUPP_AGGIUNTIVI) * counter;$else$    pezzi = 0;      $    $extra.inherit.ref = 'P2_A2';    $       $"} }, 
{  'key': '26-0',  'rifcode': 'GR0369B',  'parent': 'GR0369D',  'parent_key': '26',  'livello': '1',  'posizione': '00',  'tipo_kit': '6',  'funzione': {'codice': "pezzi = 1;$"} }, 
{  'key': '26-0-0',  'rifcode': '272357',  'parent': 'GR0369B',  'parent_key': '26-0',  'livello': '2',  'posizione': '01',  'tipo_kit': '',  'funzione': {'codice': "pezzi = 1;$"} }, 
{  'key': '26-0-1',  'rifcode': '131387',  'parent': 'GR0369B',  'parent_key': '26-0',  'livello': '2',  'posizione': '02',  'tipo_kit': '',  'funzione': {'codice': "pezzi = 1;$"} }, 
{  'key': '26-0-2',  'rifcode': '146144',  'parent': 'GR0369B',  'parent_key': '26-0',  'livello': '2',  'posizione': '03',  'tipo_kit': '',  'funzione': {'codice': "pezzi = 1;$"} }, 
{  'key': '26-0-3',  'rifcode': '146178',  'parent': 'GR0369B',  'parent_key': '26-0',  'livello': '2',  'posizione': '04',  'tipo_kit': '',  'funzione': {'codice': "pezzi = 2;$"} }, 
{  'key': '26-1',  'rifcode': '010344',  'parent': 'GR0369D',  'parent_key': '26',  'livello': '1',  'posizione': '05',  'tipo_kit': '',  'funzione': {'codice': "  pezzi = 1;$taglio = this.input.ALTEZZA_SUPP_GUIDA_DX;    $"} }, 
{  'key': '27',  'rifcode': 'GR0369S',  'parent': '',  'parent_key': '',  'livello': '0',  'posizione': 'GR0369S',  'tipo_kit': '6',  'funzione': {'codice': "   //SUPPORTO GUIDA SX APPOGGIATO DISALLINEATO$var counter = 0;    $if(this.input.ACCOPPIAMENTO=='NO')$        counter = 1;$else$    switch (this.input.TIPO_ACCOPPIAMENTO) {$        case 'MAIN':$            counter = 1;$            break;$        case 'CENTRAL':$            counter = 0;$            break;$        case 'LATERAL':$            counter = 0;$            break;$    }$if((this.input.MODELLO=='TENSE')&&(this.extra_var.TIPOLOGIA_SUPPORTO_GUIDA==33))$    pezzi = (this.extra_var.SUPPORTI_GUIDA + this.input.N_SUPP_AGGIUNTIVI) * counter;$else$    pezzi = 0;     $    $extra.inherit.ref = 'P1_A1';    $      $"} }, 
{  'key': '27-0',  'rifcode': 'GR0369B',  'parent': 'GR0369S',  'parent_key': '27',  'livello': '1',  'posizione': '00',  'tipo_kit': '6',  'funzione': {'codice': "pezzi = 1;$"} }, 
{  'key': '27-0-0',  'rifcode': '272357',  'parent': 'GR0369B',  'parent_key': '27-0',  'livello': '2',  'posizione': '01',  'tipo_kit': '',  'funzione': {'codice': "pezzi = 1;$"} }, 
{  'key': '27-0-1',  'rifcode': '131387',  'parent': 'GR0369B',  'parent_key': '27-0',  'livello': '2',  'posizione': '02',  'tipo_kit': '',  'funzione': {'codice': "pezzi = 1;$"} }, 
{  'key': '27-0-2',  'rifcode': '146144',  'parent': 'GR0369B',  'parent_key': '27-0',  'livello': '2',  'posizione': '03',  'tipo_kit': '',  'funzione': {'codice': "pezzi = 1;$"} }, 
{  'key': '27-0-3',  'rifcode': '146178',  'parent': 'GR0369B',  'parent_key': '27-0',  'livello': '2',  'posizione': '04',  'tipo_kit': '',  'funzione': {'codice': "pezzi = 2;$"} }, 
{  'key': '27-1',  'rifcode': '010344',  'parent': 'GR0369S',  'parent_key': '27',  'livello': '1',  'posizione': '05',  'tipo_kit': '',  'funzione': {'codice': "  pezzi = 1;$taglio = this.input.ALTEZZA_SUPP_GUIDA_SX;    $"} }, 
{  'key': '28',  'rifcode': 'GR0370',  'parent': '',  'parent_key': '',  'livello': '0',  'posizione': 'GR0370',  'tipo_kit': '6',  'funzione': {'codice': "   //SUPPORTO GUIDA DX APPESO ACCOPPIATO$if((this.input.MODELLO=='TENSE')&&(this.extra_var.TIPOLOGIA_SUPPORTO_GUIDA_ACC==26))$    pezzi = this.extra_var.SUPPORTI_GUIDA + this.input.N_SUPP_AGGIUNTIVI;$else$    pezzi = 0;    $    $extra.inherit.ref = 'P2_A2';    $  $"} }, 
{  'key': '28-0',  'rifcode': '272357',  'parent': 'GR0370',  'parent_key': '28',  'livello': '1',  'posizione': '01',  'tipo_kit': '',  'funzione': {'codice': " pezzi = 2;  $"} }, 
{  'key': '28-1',  'rifcode': '131383',  'parent': 'GR0370',  'parent_key': '28',  'livello': '1',  'posizione': '02',  'tipo_kit': '',  'funzione': {'codice': " pezzi = 1;  $"} }, 
{  'key': '28-2',  'rifcode': '140612',  'parent': 'GR0370',  'parent_key': '28',  'livello': '1',  'posizione': '03',  'tipo_kit': '',  'funzione': {'codice': "   pezzi = 4;    // controllare  $"} }, 
{  'key': '28-3',  'rifcode': '140522',  'parent': 'GR0370',  'parent_key': '28',  'livello': '1',  'posizione': '04',  'tipo_kit': '',  'funzione': {'codice': "pezzi = 4;$"} }, 
{  'key': '28-4',  'rifcode': '140485',  'parent': 'GR0370',  'parent_key': '28',  'livello': '1',  'posizione': '05',  'tipo_kit': '',  'funzione': {'codice': "pezzi = 4;$"} }, 
{  'key': '29',  'rifcode': 'GR0371D',  'parent': '',  'parent_key': '',  'livello': '0',  'posizione': 'GR0371D',  'tipo_kit': '6',  'funzione': {'codice': "   //SUPPORTO GUIDA DX APPOGGIATO ACCOPPIATO$if((this.input.MODELLO=='TENSE')&&(this.extra_var.TIPOLOGIA_SUPPORTO_GUIDA_ACC==39))$    pezzi = this.extra_var.SUPPORTI_GUIDA + this.input.N_SUPP_AGGIUNTIVI;$else$    pezzi = 0;     $    $extra.inherit.ref = 'P2_A2';  $"} }, 
{  'key': '29-0',  'rifcode': 'GR0371B',  'parent': 'GR0371D',  'parent_key': '29',  'livello': '1',  'posizione': '00',  'tipo_kit': '6',  'funzione': {'codice': "pezzi = 1;$"} }, 
{  'key': '29-0-0',  'rifcode': '272357',  'parent': 'GR0371B',  'parent_key': '29-0',  'livello': '2',  'posizione': '01',  'tipo_kit': '',  'funzione': {'codice': "pezzi = 2;$"} }, 
{  'key': '29-0-1',  'rifcode': '131384',  'parent': 'GR0371B',  'parent_key': '29-0',  'livello': '2',  'posizione': '02',  'tipo_kit': '',  'funzione': {'codice': " pezzi = 1;  $"} }, 
{  'key': '29-0-2',  'rifcode': '131385',  'parent': 'GR0371B',  'parent_key': '29-0',  'livello': '2',  'posizione': '03',  'tipo_kit': '',  'funzione': {'codice': " pezzi = 1;  $"} }, 
{  'key': '29-0-3',  'rifcode': '146144',  'parent': 'GR0371B',  'parent_key': '29-0',  'livello': '2',  'posizione': '04',  'tipo_kit': '',  'funzione': {'codice': "pezzi = 4;  $"} }, 
{  'key': '29-0-4',  'rifcode': '140612',  'parent': 'GR0371B',  'parent_key': '29-0',  'livello': '2',  'posizione': '05',  'tipo_kit': '',  'funzione': {'codice': " pezzi = 4;  $"} }, 
{  'key': '29-0-5',  'rifcode': '140485',  'parent': 'GR0371B',  'parent_key': '29-0',  'livello': '2',  'posizione': '06',  'tipo_kit': '',  'funzione': {'codice': "pezzi = 4;$"} }, 
{  'key': '29-0-6',  'rifcode': '140522',  'parent': 'GR0371B',  'parent_key': '29-0',  'livello': '2',  'posizione': '07',  'tipo_kit': '',  'funzione': {'codice': "pezzi = 4;$"} }, 
{  'key': '29-1',  'rifcode': '010344',  'parent': 'GR0371D',  'parent_key': '29',  'livello': '1',  'posizione': '08',  'tipo_kit': '',  'funzione': {'codice': "  pezzi = 1;$taglio = this.input.ALTEZZA_SUPP_GUIDA_DX;    $"} }, 
{  'key': '30',  'rifcode': 'GR0371S',  'parent': '',  'parent_key': '',  'livello': '0',  'posizione': 'GR0371S',  'tipo_kit': '6',  'funzione': {'codice': "    //SUPPORTO GUIDA SX APPOGGIATO ACCOPPIATO$if((this.input.MODELLO=='TENSE')&&(this.extra_var.TIPOLOGIA_SUPPORTO_GUIDA_ACC==39))$    pezzi = this.extra_var.SUPPORTI_GUIDA + this.input.N_SUPP_AGGIUNTIVI;$else$    pezzi = 0;     $    $extra.inherit.ref = 'P1_A1';    $      $"} }, 
{  'key': '30-0',  'rifcode': 'GR0371B',  'parent': 'GR0371S',  'parent_key': '30',  'livello': '1',  'posizione': '00',  'tipo_kit': '6',  'funzione': {'codice': "pezzi = 1;$"} }, 
{  'key': '30-0-0',  'rifcode': '272357',  'parent': 'GR0371B',  'parent_key': '30-0',  'livello': '2',  'posizione': '01',  'tipo_kit': '',  'funzione': {'codice': "pezzi = 2;$"} }, 
{  'key': '30-0-1',  'rifcode': '131384',  'parent': 'GR0371B',  'parent_key': '30-0',  'livello': '2',  'posizione': '02',  'tipo_kit': '',  'funzione': {'codice': " pezzi = 1;  $"} }, 
{  'key': '30-0-2',  'rifcode': '131385',  'parent': 'GR0371B',  'parent_key': '30-0',  'livello': '2',  'posizione': '03',  'tipo_kit': '',  'funzione': {'codice': " pezzi = 1;  $"} }, 
{  'key': '30-0-3',  'rifcode': '146144',  'parent': 'GR0371B',  'parent_key': '30-0',  'livello': '2',  'posizione': '04',  'tipo_kit': '',  'funzione': {'codice': "pezzi = 4;  $"} }, 
{  'key': '30-0-4',  'rifcode': '140612',  'parent': 'GR0371B',  'parent_key': '30-0',  'livello': '2',  'posizione': '05',  'tipo_kit': '',  'funzione': {'codice': " pezzi = 4;  $"} }, 
{  'key': '30-0-5',  'rifcode': '140485',  'parent': 'GR0371B',  'parent_key': '30-0',  'livello': '2',  'posizione': '06',  'tipo_kit': '',  'funzione': {'codice': "pezzi = 4;$"} }, 
{  'key': '30-0-6',  'rifcode': '140522',  'parent': 'GR0371B',  'parent_key': '30-0',  'livello': '2',  'posizione': '07',  'tipo_kit': '',  'funzione': {'codice': "pezzi = 4;$"} }, 
{  'key': '30-1',  'rifcode': '010344',  'parent': 'GR0371S',  'parent_key': '30',  'livello': '1',  'posizione': '08',  'tipo_kit': '',  'funzione': {'codice': " pezzi = 1;$taglio = this.input.ALTEZZA_SUPP_GUIDA_SX;  $"} }, 
{  'key': '31',  'rifcode': 'GR0372D',  'parent': '',  'parent_key': '',  'livello': '0',  'posizione': 'GR0372D',  'tipo_kit': '6',  'funzione': {'codice': "      //GAMBA DX STD$if((this.input.MODELLO=='TENSE PLUS')&&(this.input.GAMBA_TELESCOPICA=='NO'))${$    if(this.input.ACCOPPIAMENTO=='NO')$        pezzi = 1;$    else$    {$        switch (this.input.TIPO_ACCOPPIAMENTO) $        {$            case 'MAIN':$                pezzi = 1;$                break;$            case 'CENTRAL':$                pezzi = 1;$                break;$            case 'LATERAL':$                pezzi = 1;$                break;$        }$    }    $}        $else$    pezzi = 0;    $$extra.inherit.ref = 'A2';    $extra.inherit.lav = 'STD';$              $"} }, 
{  'key': '31-0',  'rifcode': 'GR0372B',  'parent': 'GR0372D',  'parent_key': '31',  'livello': '1',  'posizione': '01',  'tipo_kit': '6',  'funzione': {'codice': "pezzi = 1;$"} }, 
{  'key': '31-0-0',  'rifcode': '146180',  'parent': 'GR0372B',  'parent_key': '31-0',  'livello': '2',  'posizione': '01',  'tipo_kit': '',  'funzione': {'codice': "pezzi = 4;$"} }, 
{  'key': '31-0-1',  'rifcode': '140812',  'parent': 'GR0372B',  'parent_key': '31-0',  'livello': '2',  'posizione': '02',  'tipo_kit': '',  'funzione': {'codice': "pezzi = 4;$"} }, 
{  'key': '31-0-2',  'rifcode': '131388',  'parent': 'GR0372B',  'parent_key': '31-0',  'livello': '2',  'posizione': '03',  'tipo_kit': '',  'funzione': {'codice': "pezzi = 1;$"} }, 
{  'key': '31-0-3',  'rifcode': '146425',  'parent': 'GR0372B',  'parent_key': '31-0',  'livello': '2',  'posizione': '04',  'tipo_kit': '',  'funzione': {'codice': "pezzi = 1;$"} }, 
{  'key': '31-0-4',  'rifcode': '122267',  'parent': 'GR0372B',  'parent_key': '31-0',  'livello': '2',  'posizione': '05',  'tipo_kit': '',  'funzione': {'codice': "pezzi = 1;   $"} }, 
{  'key': '31-0-5',  'rifcode': '122245',  'parent': 'GR0372B',  'parent_key': '31-0',  'livello': '2',  'posizione': '07',  'tipo_kit': '',  'funzione': {'codice': "pezzi = 1;$"} }, 
{  'key': '31-1',  'rifcode': '010618',  'parent': 'GR0372D',  'parent_key': '31',  'livello': '1',  'posizione': '07',  'tipo_kit': '',  'funzione': {'codice': "pezzi = 1;$taglio = this.input.ALTEZZA_GAMBA_DX - 10.5;  $//misura da terra a punto medio piastrino fissaggio a guida$$$$//taglio = this.input.ALTEZZA_GAMBA_DX - 6.4;   fino a 05/08/2025$"} }, 
{  'key': '32',  'rifcode': 'GR0372S',  'parent': '',  'parent_key': '',  'livello': '0',  'posizione': 'GR0372S',  'tipo_kit': '6',  'funzione': {'codice': "     //GAMBA SX STD$if((this.input.MODELLO=='TENSE PLUS')&&(this.input.GAMBA_TELESCOPICA=='NO'))${$    if(this.input.ACCOPPIAMENTO=='NO')$        pezzi = 1;$    else$    {$        switch (this.input.TIPO_ACCOPPIAMENTO) $        {$            case 'MAIN':$                pezzi = 1;$                break;$            case 'CENTRAL':$                pezzi = 0;$                break;$            case 'LATERAL':$                pezzi = 0;$                break;$        }$    }    $}        $else$    pezzi = 0;    $    $extra.inherit.ref = 'A1';    $extra.inherit.lav = 'STD';$$          $"} }, 
{  'key': '32-0',  'rifcode': 'GR0372B',  'parent': 'GR0372S',  'parent_key': '32',  'livello': '1',  'posizione': '01',  'tipo_kit': '6',  'funzione': {'codice': "pezzi = 1;$"} }, 
{  'key': '32-0-0',  'rifcode': '146180',  'parent': 'GR0372B',  'parent_key': '32-0',  'livello': '2',  'posizione': '01',  'tipo_kit': '',  'funzione': {'codice': "pezzi = 4;$"} }, 
{  'key': '32-0-1',  'rifcode': '140812',  'parent': 'GR0372B',  'parent_key': '32-0',  'livello': '2',  'posizione': '02',  'tipo_kit': '',  'funzione': {'codice': "pezzi = 4;$"} }, 
{  'key': '32-0-2',  'rifcode': '131388',  'parent': 'GR0372B',  'parent_key': '32-0',  'livello': '2',  'posizione': '03',  'tipo_kit': '',  'funzione': {'codice': "pezzi = 1;$"} }, 
{  'key': '32-0-3',  'rifcode': '146425',  'parent': 'GR0372B',  'parent_key': '32-0',  'livello': '2',  'posizione': '04',  'tipo_kit': '',  'funzione': {'codice': "pezzi = 1;$"} }, 
{  'key': '32-0-4',  'rifcode': '122267',  'parent': 'GR0372B',  'parent_key': '32-0',  'livello': '2',  'posizione': '05',  'tipo_kit': '',  'funzione': {'codice': "pezzi = 1;   $"} }, 
{  'key': '32-0-5',  'rifcode': '122245',  'parent': 'GR0372B',  'parent_key': '32-0',  'livello': '2',  'posizione': '07',  'tipo_kit': '',  'funzione': {'codice': "pezzi = 1;$"} }, 
{  'key': '32-1',  'rifcode': '010618',  'parent': 'GR0372S',  'parent_key': '32',  'livello': '1',  'posizione': '07',  'tipo_kit': '',  'funzione': {'codice': " pezzi = 1;$taglio = this.input.ALTEZZA_GAMBA_SX - 10.5;  $$//misura da terra a punto medio piastrino fissaggio a guida$$$$//taglio = this.input.ALTEZZA_GAMBA_DX - 6.4;   fino a 05/08/2025  $"} }, 
{  'key': '33',  'rifcode': 'GR0373D',  'parent': '',  'parent_key': '',  'livello': '0',  'posizione': 'GR0373D',  'tipo_kit': '6',  'funzione': {'codice': "      //GAMBA DX MONOBLOCCO$if((this.input.MODELLO=='TENSE PLUS')&&(this.input.GAMBA_TELESCOPICA=='YES'))${$    if((this.input.ACCOPPIAMENTO=='YES')&&(this.input.POSIZIONE_GAMBA_TEL=='LEFT'))$    {$        switch (this.input.TIPO_ACCOPPIAMENTO) $        {$        case 'MAIN':$            pezzi = 1;$            break;$        case 'CENTRAL':$            pezzi = 1;$            break;$        case 'LATERAL':$            pezzi = 1;$            break;$        }$    }    $    else$    {$        switch (this.input.POSIZIONE_GAMBA_TEL) {$            case 'LEFT':$                pezzi = 1;$                break;$            case 'RIGHT':$                pezzi = 0;$                break;$        }$    }    $}        $else$    pezzi = 0;  $    $extra.inherit.ref = 'A2';$extra.inherit.lav = '110';$              $"} }, 
{  'key': '33-0',  'rifcode': 'GR0373B',  'parent': 'GR0373D',  'parent_key': '33',  'livello': '1',  'posizione': '00',  'tipo_kit': '6',  'funzione': {'codice': "pezzi = 1;$"} }, 
{  'key': '33-0-0',  'rifcode': '122244',  'parent': 'GR0373B',  'parent_key': '33-0',  'livello': '2',  'posizione': '01',  'tipo_kit': '',  'funzione': {'codice': "pezzi = 1;$"} }, 
{  'key': '33-0-1',  'rifcode': '111468',  'parent': 'GR0373B',  'parent_key': '33-0',  'livello': '2',  'posizione': '02',  'tipo_kit': '',  'funzione': {'codice': "pezzi = 1;$"} }, 
{  'key': '33-0-2',  'rifcode': '146180',  'parent': 'GR0373B',  'parent_key': '33-0',  'livello': '2',  'posizione': '03',  'tipo_kit': '',  'funzione': {'codice': "pezzi = 16;$"} }, 
{  'key': '33-0-3',  'rifcode': '140812',  'parent': 'GR0373B',  'parent_key': '33-0',  'livello': '2',  'posizione': '04',  'tipo_kit': '',  'funzione': {'codice': "pezzi = 4;$"} }, 
{  'key': '33-0-4',  'rifcode': '131388',  'parent': 'GR0373B',  'parent_key': '33-0',  'livello': '2',  'posizione': '05',  'tipo_kit': '',  'funzione': {'codice': "pezzi = 1;$"} }, 
{  'key': '33-0-5',  'rifcode': '146442',  'parent': 'GR0373B',  'parent_key': '33-0',  'livello': '2',  'posizione': '06',  'tipo_kit': '',  'funzione': {'codice': "pezzi = 1;$"} }, 
{  'key': '33-0-6',  'rifcode': '122268',  'parent': 'GR0373B',  'parent_key': '33-0',  'livello': '2',  'posizione': '08',  'tipo_kit': '',  'funzione': {'codice': "pezzi = 1;   $"} }, 
{  'key': '33-1',  'rifcode': '010592',  'parent': 'GR0373D',  'parent_key': '33',  'livello': '1',  'posizione': '07',  'tipo_kit': '',  'funzione': {'codice': "  pezzi = 1;$taglio = this.input.ALTEZZA_GAMBA_DX - 53.8;    $"} }, 
{  'key': '33-2',  'rifcode': '010618',  'parent': 'GR0373D',  'parent_key': '33',  'livello': '1',  'posizione': '09',  'tipo_kit': '',  'funzione': {'codice': "pezzi = 1;$taglio = this.input.ALTEZZA_GAMBA_DX - 6.4;$"} }, 
{  'key': '34',  'rifcode': 'GR0373S',  'parent': '',  'parent_key': '',  'livello': '0',  'posizione': 'GR0373S',  'tipo_kit': '6',  'funzione': {'codice': "      //GAMBA SX MONOBLOCCO$if((this.input.MODELLO=='TENSE PLUS')&&(this.input.GAMBA_TELESCOPICA=='YES'))${$    if((this.input.ACCOPPIAMENTO=='YES')&&(this.input.POSIZIONE_GAMBA_TEL=='RIGHT'))$    {$        switch (this.input.TIPO_ACCOPPIAMENTO) {$        case 'MAIN':$            pezzi = 1;$            break;$        case 'CENTRAL':$            pezzi = 0;$            break;$        case 'LATERAL':$            pezzi = 0;$            break;$            }$    }$    else$    {$        switch (this.input.POSIZIONE_GAMBA_TEL) $        {$            case 'LEFT':$                pezzi = 0;$                break;$            case 'RIGHT':$                pezzi = 1;$                break;$        }$    }$}$else$    pezzi = 0;  $    $extra.inherit.ref = 'A1';   $extra.inherit.lav = '110';$              $"} }, 
{  'key': '34-0',  'rifcode': 'GR0373B',  'parent': 'GR0373S',  'parent_key': '34',  'livello': '1',  'posizione': '00',  'tipo_kit': '6',  'funzione': {'codice': "pezzi = 1;$"} }, 
{  'key': '34-0-0',  'rifcode': '122244',  'parent': 'GR0373B',  'parent_key': '34-0',  'livello': '2',  'posizione': '01',  'tipo_kit': '',  'funzione': {'codice': "pezzi = 1;$"} }, 
{  'key': '34-0-1',  'rifcode': '111468',  'parent': 'GR0373B',  'parent_key': '34-0',  'livello': '2',  'posizione': '02',  'tipo_kit': '',  'funzione': {'codice': "pezzi = 1;$"} }, 
{  'key': '34-0-2',  'rifcode': '146180',  'parent': 'GR0373B',  'parent_key': '34-0',  'livello': '2',  'posizione': '03',  'tipo_kit': '',  'funzione': {'codice': "pezzi = 16;$"} }, 
{  'key': '34-0-3',  'rifcode': '140812',  'parent': 'GR0373B',  'parent_key': '34-0',  'livello': '2',  'posizione': '04',  'tipo_kit': '',  'funzione': {'codice': "pezzi = 4;$"} }, 
{  'key': '34-0-4',  'rifcode': '131388',  'parent': 'GR0373B',  'parent_key': '34-0',  'livello': '2',  'posizione': '05',  'tipo_kit': '',  'funzione': {'codice': "pezzi = 1;$"} }, 
{  'key': '34-0-5',  'rifcode': '146442',  'parent': 'GR0373B',  'parent_key': '34-0',  'livello': '2',  'posizione': '06',  'tipo_kit': '',  'funzione': {'codice': "pezzi = 1;$"} }, 
{  'key': '34-0-6',  'rifcode': '122268',  'parent': 'GR0373B',  'parent_key': '34-0',  'livello': '2',  'posizione': '08',  'tipo_kit': '',  'funzione': {'codice': "pezzi = 1;   $"} }, 
{  'key': '34-1',  'rifcode': '010592',  'parent': 'GR0373S',  'parent_key': '34',  'livello': '1',  'posizione': '07',  'tipo_kit': '',  'funzione': {'codice': "pezzi = 1;$taglio = this.input.ALTEZZA_GAMBA_SX - 53.8;$"} }, 
{  'key': '34-2',  'rifcode': '010618',  'parent': 'GR0373S',  'parent_key': '34',  'livello': '1',  'posizione': '09',  'tipo_kit': '',  'funzione': {'codice': "pezzi = 1;$taglio = this.input.ALTEZZA_GAMBA_SX - 6.4;$"} }, 
{  'key': '35',  'rifcode': 'GR0374D',  'parent': '',  'parent_key': '',  'livello': '0',  'posizione': 'GR0374D',  'tipo_kit': '6',  'funzione': {'codice': "      //GAMBA DX TELESCOPICA$if((this.input.MODELLO=='TENSE PLUS')&&(this.input.GAMBA_TELESCOPICA=='YES'))${$    if((this.input.ACCOPPIAMENTO=='YES')&&(this.input.POSIZIONE_GAMBA_TEL=='RIGHT'))$    {$        switch (this.input.TIPO_ACCOPPIAMENTO) {$        case 'MAIN':$            pezzi = 0;$            break;$        case 'CENTRAL':$            pezzi = 0;$            break;$        case 'LATERAL':$            pezzi = 1;$            break;$            }$    }        $    else$    {$        switch (this.input.POSIZIONE_GAMBA_TEL) {$            case 'LEFT':$                pezzi = 0;$                break;$            case 'RIGHT':$                pezzi = 1;$                break;$        }$    }    $}        $else$    pezzi = 0;$    $extra.inherit.ref = 'A2';$extra.inherit.lav = 'TEL';$              $"} }, 
{  'key': '35-0',  'rifcode': 'GR0374B',  'parent': 'GR0374D',  'parent_key': '35',  'livello': '1',  'posizione': '00',  'tipo_kit': '6',  'funzione': {'codice': "pezzi = 1;$"} }, 
{  'key': '35-0-0',  'rifcode': '272358',  'parent': 'GR0374B',  'parent_key': '35-0',  'livello': '2',  'posizione': '01',  'tipo_kit': '',  'funzione': {'codice': "pezzi = 1;$"} }, 
{  'key': '35-0-1',  'rifcode': '122244',  'parent': 'GR0374B',  'parent_key': '35-0',  'livello': '2',  'posizione': '02',  'tipo_kit': '',  'funzione': {'codice': "pezzi = 1;$"} }, 
{  'key': '35-0-2',  'rifcode': '111468',  'parent': 'GR0374B',  'parent_key': '35-0',  'livello': '2',  'posizione': '03',  'tipo_kit': '',  'funzione': {'codice': "pezzi = 1;$"} }, 
{  'key': '35-0-3',  'rifcode': '131378',  'parent': 'GR0374B',  'parent_key': '35-0',  'livello': '2',  'posizione': '04',  'tipo_kit': '',  'funzione': {'codice': "pezzi = 1;$"} }, 
{  'key': '35-0-4',  'rifcode': '146324',  'parent': 'GR0374B',  'parent_key': '35-0',  'livello': '2',  'posizione': '05',  'tipo_kit': '',  'funzione': {'codice': "pezzi = 1;$"} }, 
{  'key': '35-0-5',  'rifcode': '146180',  'parent': 'GR0374B',  'parent_key': '35-0',  'livello': '2',  'posizione': '06',  'tipo_kit': '',  'funzione': {'codice': " pezzi = 20;  $"} }, 
{  'key': '35-0-6',  'rifcode': '140812',  'parent': 'GR0374B',  'parent_key': '35-0',  'livello': '2',  'posizione': '07',  'tipo_kit': '',  'funzione': {'codice': "pezzi = 4;$"} }, 
{  'key': '35-0-7',  'rifcode': '260053',  'parent': 'GR0374B',  'parent_key': '35-0',  'livello': '2',  'posizione': '08',  'tipo_kit': '',  'funzione': {'codice': "pezzi = 1;$"} }, 
{  'key': '35-0-8',  'rifcode': '140712',  'parent': 'GR0374B',  'parent_key': '35-0',  'livello': '2',  'posizione': '09',  'tipo_kit': '',  'funzione': {'codice': "pezzi = 1;$"} }, 
{  'key': '35-0-9',  'rifcode': '010618',  'parent': 'GR0374B',  'parent_key': '35-0',  'livello': '2',  'posizione': '10',  'tipo_kit': '',  'funzione': {'codice': "pezzi = 1;$taglio = 75.9;$$extra.inherit.pos = 'inf';$"} }, 
{  'key': '35-0-10',  'rifcode': '131388',  'parent': 'GR0374B',  'parent_key': '35-0',  'livello': '2',  'posizione': '12',  'tipo_kit': '',  'funzione': {'codice': " pezzi = 1;  $"} }, 
{  'key': '35-0-11',  'rifcode': '131402',  'parent': 'GR0374B',  'parent_key': '35-0',  'livello': '2',  'posizione': '14',  'tipo_kit': '',  'funzione': {'codice': "pezzi = 1;   $"} }, 
{  'key': '35-0-12',  'rifcode': '122268',  'parent': 'GR0374B',  'parent_key': '35-0',  'livello': '2',  'posizione': '15',  'tipo_kit': '',  'funzione': {'codice': "pezzi = 1;   $"} }, 
{  'key': '35-0-13',  'rifcode': '146210',  'parent': 'GR0374B',  'parent_key': '35-0',  'livello': '2',  'posizione': '16',  'tipo_kit': '',  'funzione': {'codice': "pezzi = 1;$"} }, 
{  'key': '35-0-14',  'rifcode': '111498',  'parent': 'GR0374B',  'parent_key': '35-0',  'livello': '2',  'posizione': '17',  'tipo_kit': '',  'funzione': {'codice': "pezzi = 1;   $"} }, 
{  'key': '35-0-15',  'rifcode': '146442',  'parent': 'GR0374B',  'parent_key': '35-0',  'livello': '2',  'posizione': '18',  'tipo_kit': '',  'funzione': {'codice': "pezzi = 1;   $"} }, 
{  'key': '35-1',  'rifcode': '010618',  'parent': 'GR0374D',  'parent_key': '35',  'livello': '1',  'posizione': '11',  'tipo_kit': '',  'funzione': {'codice': "pezzi = 1;$taglio = this.input.ALTEZZA_GAMBA_DX - 156.9;$$extra.inherit.pos = 'sup';$$/* tra vite superiore barra filettata e snodo ci sarebbero circa 25 cm$servono per evitare che, a gamba completamente sollevata, il profilo che sporge sia completamenete a sbalzo$*/$$"} }, 
{  'key': '35-2',  'rifcode': '010592',  'parent': 'GR0374D',  'parent_key': '35',  'livello': '1',  'posizione': '13',  'tipo_kit': '',  'funzione': {'codice': " pezzi = 1;$taglio = this.input.ALTEZZA_GAMBA_DX - 58;  $"} }, 
{  'key': '36',  'rifcode': 'GR0374S',  'parent': '',  'parent_key': '',  'livello': '0',  'posizione': 'GR0374S',  'tipo_kit': '6',  'funzione': {'codice': "      //GAMBA SX TELESCOPICA$if((this.input.MODELLO=='TENSE PLUS')&&(this.input.GAMBA_TELESCOPICA=='YES'))${$    if((this.input.ACCOPPIAMENTO=='YES')&&(this.input.POSIZIONE_GAMBA_TEL=='LEFT'))$    {$        switch (this.input.TIPO_ACCOPPIAMENTO) {$        case 'MAIN':$            pezzi = 1;$            break;$        case 'CENTRAL':$            pezzi = 0;$            break;$        case 'LATERAL':$            pezzi = 0;$            break;$          }$    }      $    else$    {$        switch (this.input.POSIZIONE_GAMBA_TEL) {$            case 'LEFT':$                pezzi = 1;$                break;$            case 'RIGHT':$                pezzi = 0;$                break;$        }$    }    $}        $else$    pezzi = 0;  $    $extra.inherit.ref = 'A1';  $extra.inherit.lav = 'TEL';$          $"} }, 
{  'key': '36-0',  'rifcode': 'GR0374B',  'parent': 'GR0374S',  'parent_key': '36',  'livello': '1',  'posizione': '00',  'tipo_kit': '6',  'funzione': {'codice': "pezzi = 1;$"} }, 
{  'key': '36-0-0',  'rifcode': '272358',  'parent': 'GR0374B',  'parent_key': '36-0',  'livello': '2',  'posizione': '01',  'tipo_kit': '',  'funzione': {'codice': "pezzi = 1;$"} }, 
{  'key': '36-0-1',  'rifcode': '122244',  'parent': 'GR0374B',  'parent_key': '36-0',  'livello': '2',  'posizione': '02',  'tipo_kit': '',  'funzione': {'codice': "pezzi = 1;$"} }, 
{  'key': '36-0-2',  'rifcode': '111468',  'parent': 'GR0374B',  'parent_key': '36-0',  'livello': '2',  'posizione': '03',  'tipo_kit': '',  'funzione': {'codice': "pezzi = 1;$"} }, 
{  'key': '36-0-3',  'rifcode': '131378',  'parent': 'GR0374B',  'parent_key': '36-0',  'livello': '2',  'posizione': '04',  'tipo_kit': '',  'funzione': {'codice': "pezzi = 1;$"} }, 
{  'key': '36-0-4',  'rifcode': '146324',  'parent': 'GR0374B',  'parent_key': '36-0',  'livello': '2',  'posizione': '05',  'tipo_kit': '',  'funzione': {'codice': "pezzi = 1;$"} }, 
{  'key': '36-0-5',  'rifcode': '146180',  'parent': 'GR0374B',  'parent_key': '36-0',  'livello': '2',  'posizione': '06',  'tipo_kit': '',  'funzione': {'codice': " pezzi = 20;  $"} }, 
{  'key': '36-0-6',  'rifcode': '140812',  'parent': 'GR0374B',  'parent_key': '36-0',  'livello': '2',  'posizione': '07',  'tipo_kit': '',  'funzione': {'codice': "pezzi = 4;$"} }, 
{  'key': '36-0-7',  'rifcode': '260053',  'parent': 'GR0374B',  'parent_key': '36-0',  'livello': '2',  'posizione': '08',  'tipo_kit': '',  'funzione': {'codice': "pezzi = 1;$"} }, 
{  'key': '36-0-8',  'rifcode': '140712',  'parent': 'GR0374B',  'parent_key': '36-0',  'livello': '2',  'posizione': '09',  'tipo_kit': '',  'funzione': {'codice': "pezzi = 1;$"} }, 
{  'key': '36-0-9',  'rifcode': '010618',  'parent': 'GR0374B',  'parent_key': '36-0',  'livello': '2',  'posizione': '10',  'tipo_kit': '',  'funzione': {'codice': "pezzi = 1;$taglio = 75.9;$$extra.inherit.pos = 'inf';$"} }, 
{  'key': '36-0-10',  'rifcode': '131388',  'parent': 'GR0374B',  'parent_key': '36-0',  'livello': '2',  'posizione': '12',  'tipo_kit': '',  'funzione': {'codice': " pezzi = 1;  $"} }, 
{  'key': '36-0-11',  'rifcode': '131402',  'parent': 'GR0374B',  'parent_key': '36-0',  'livello': '2',  'posizione': '14',  'tipo_kit': '',  'funzione': {'codice': "pezzi = 1;   $"} }, 
{  'key': '36-0-12',  'rifcode': '122268',  'parent': 'GR0374B',  'parent_key': '36-0',  'livello': '2',  'posizione': '15',  'tipo_kit': '',  'funzione': {'codice': "pezzi = 1;   $"} }, 
{  'key': '36-0-13',  'rifcode': '146210',  'parent': 'GR0374B',  'parent_key': '36-0',  'livello': '2',  'posizione': '16',  'tipo_kit': '',  'funzione': {'codice': "pezzi = 1;$"} }, 
{  'key': '36-0-14',  'rifcode': '111498',  'parent': 'GR0374B',  'parent_key': '36-0',  'livello': '2',  'posizione': '17',  'tipo_kit': '',  'funzione': {'codice': "pezzi = 1;   $"} }, 
{  'key': '36-0-15',  'rifcode': '146442',  'parent': 'GR0374B',  'parent_key': '36-0',  'livello': '2',  'posizione': '18',  'tipo_kit': '',  'funzione': {'codice': "pezzi = 1;   $"} }, 
{  'key': '36-1',  'rifcode': '010618',  'parent': 'GR0374S',  'parent_key': '36',  'livello': '1',  'posizione': '11',  'tipo_kit': '',  'funzione': {'codice': " pezzi = 1;$taglio = this.input.ALTEZZA_GAMBA_DX - 156.9;$$extra.inherit.pos = 'sup';$$/* tra vite superiore barra filettata e snodo ci sarebbero circa 25 cm$servono per evitare che, a gamba completamente sollevata, il profilo che sporge sia completamenete a sbalzo$*/$  $"} }, 
{  'key': '36-2',  'rifcode': '010592',  'parent': 'GR0374S',  'parent_key': '36',  'livello': '1',  'posizione': '13',  'tipo_kit': '',  'funzione': {'codice': "pezzi = 1;$taglio = this.input.ALTEZZA_GAMBA_SX - 58;      $"} }, 
{  'key': '37',  'rifcode': 'GR0385',  'parent': '',  'parent_key': '',  'livello': '0',  'posizione': 'GR0385',  'tipo_kit': '6',  'funzione': {'codice': "   // GRUPPO STAFFA A SOFFITTO$$if((this.input.MODELLO=='TENSE PLUS')&&(this.input.GAMBA_TELESCOPICA=='NO')&&(this.input.TIPO_SUPP_CASSONETTO=='CEILING'))${$    switch (this.input.TIPO_ATT_SOFFITTO) {$        case 'STANDARD':$            pezzi = 0;$            break;$        case 'FIX POSITION':$            pezzi = 2;$            break;$    }$}    $else$    pezzi = 0;  $    $extra.inherit.ref = 'P1_P2';$            $"} }, 
{  'key': '37-0',  'rifcode': '130186',  'parent': 'GR0385',  'parent_key': '37',  'livello': '1',  'posizione': '01',  'tipo_kit': '',  'funzione': {'codice': "pezzi = 1;  $"} }, 
{  'key': '37-1',  'rifcode': '140707',  'parent': 'GR0385',  'parent_key': '37',  'livello': '1',  'posizione': '02',  'tipo_kit': '',  'funzione': {'codice': "pezzi = 2 ;  $"} }, 
{  'key': '37-2',  'rifcode': '272350',  'parent': 'GR0385',  'parent_key': '37',  'livello': '1',  'posizione': '03',  'tipo_kit': '',  'funzione': {'codice': "pezzi = 1;$"} }, 
 ];

  return this.cloneMyObj(FISHER_EL);
  }



    crea_FISHER_COD(){
    let FISHER_COD = [
                   {  'code': 'GR0346',  'mltm': { 'c':'0', 't': '0'},  'tipo_op': '1',  'img': '../disegni_smeup/NONE.JPG',  'classe': { 'des1':'GR', 'des2': 'VIRTUAL GROUP'},  'descrizione': { 'id':'GRUPPO GUIDA CON    ZIP TENSE', 'des': 'GRUPPO GUIDA CON    ZIP TENSE'},  'misura': 0.00,  'prezzo': -1.00,  'costo': 0.00,  'lastcost': -1.00,  'peso': 0.00,  'peso_medio': 0.00,  'config': '',  'storico': '[]',  'unita': '',  'sorgente': '' }, 
                   {  'code': 'GR0347',  'mltm': { 'c':'0', 't': '0'},  'tipo_op': '1',  'img': '../disegni_smeup/NONE.JPG',  'classe': { 'des1':'GR', 'des2': 'VIRTUAL GROUP'},  'descrizione': { 'id':'GRUPPO GUIDA SENZA    ZIP TENSE', 'des': 'GRUPPO GUIDA SENZA    ZIP TENSE'},  'misura': 0.00,  'prezzo': -1.00,  'costo': 0.00,  'lastcost': -1.00,  'peso': 0.00,  'peso_medio': 0.00,  'config': '',  'storico': '[]',  'unita': '',  'sorgente': '' }, 
                   {  'code': 'GR0363',  'mltm': { 'c':'0', 't': '0'},  'tipo_op': '1',  'img': '../disegni_smeup/NONE.JPG',  'classe': { 'des1':'GR', 'des2': 'VIRTUAL GROUP'},  'descrizione': { 'id':'GRUPPO TETTUCCIO    TENSE', 'des': 'GRUPPO TETTUCCIO    TENSE'},  'misura': 0.00,  'prezzo': -1.00,  'costo': 0.00,  'lastcost': -1.00,  'peso': 0.00,  'peso_medio': 0.00,  'config': '',  'storico': '[]',  'unita': '',  'sorgente': '' }, 
                   {  'code': 'GR0364',  'mltm': { 'c':'0', 't': '0'},  'tipo_op': '1',  'img': '../disegni_smeup/NONE.JPG',  'classe': { 'des1':'GR', 'des2': 'VIRTUAL GROUP'},  'descrizione': { 'id':'SUPPORTO GUIDA    SINGOLO H STD TENSE', 'des': 'SUPPORTO GUIDA    SINGOLO H STD TENSE'},  'misura': 0.00,  'prezzo': -1.00,  'costo': 0.00,  'lastcost': -1.00,  'peso': 0.00,  'peso_medio': 0.00,  'config': '',  'storico': '[]',  'unita': '',  'sorgente': '' }, 
                   {  'code': 'GR0368',  'mltm': { 'c':'0', 't': '0'},  'tipo_op': '1',  'img': '../disegni_smeup/NONE.JPG',  'classe': { 'des1':'GR', 'des2': 'VIRTUAL GROUP'},  'descrizione': { 'id':'SUPPORTO    GUIDA DISASSATO TENSE', 'des': 'SUPPORTO    GUIDA DISASSATO TENSE'},  'misura': 0.00,  'prezzo': -1.00,  'costo': 0.00,  'lastcost': -1.00,  'peso': 0.00,  'peso_medio': 0.00,  'config': '',  'storico': '[]',  'unita': '',  'sorgente': '' }, 
                   {  'code': 'GR0370',  'mltm': { 'c':'0', 't': '0'},  'tipo_op': '1',  'img': '../disegni_smeup/NONE.JPG',  'classe': { 'des1':'GR', 'des2': 'VIRTUAL GROUP'},  'descrizione': { 'id':'SUPPORTO    GUIDA ACCOPPIATO TENSE', 'des': 'SUPPORTO    GUIDA ACCOPPIATO TENSE'},  'misura': 0.00,  'prezzo': -1.00,  'costo': 0.00,  'lastcost': -1.00,  'peso': 0.00,  'peso_medio': 0.00,  'config': '',  'storico': '[]',  'unita': '',  'sorgente': '' }, 
                   {  'code': 'GR0366',  'mltm': { 'c':'0', 't': '0'},  'tipo_op': '1',  'img': '../disegni_smeup/NONE.JPG',  'classe': { 'des1':'GR', 'des2': 'VIRTUAL GROUP'},  'descrizione': { 'id':'SUPPORTO    GUIDA LATERALE TENSE', 'des': 'SUPPORTO    GUIDA LATERALE TENSE'},  'misura': 0.00,  'prezzo': -1.00,  'costo': 0.00,  'lastcost': -1.00,  'peso': 0.00,  'peso_medio': 0.00,  'config': '',  'storico': '[]',  'unita': '',  'sorgente': '' }, 
                   {  'code': 'GR0365D',  'mltm': { 'c':'0', 't': '0'},  'tipo_op': '1',  'img': '../disegni_smeup/NONE.JPG',  'classe': { 'des1':'GR', 'des2': 'VIRTUAL GROUP'},  'descrizione': { 'id':'SUPPORTO GUIDA SINGOLO CON DISTANZIALE TENSE', 'des': 'SUPPORTO GUIDA SINGOLO CON DISTANZIALE TENSE'},  'misura': 0.00,  'prezzo': -1.00,  'costo': 0.00,  'lastcost': -1.00,  'peso': 0.00,  'peso_medio': 0.00,  'config': '',  'storico': '[]',  'unita': '',  'sorgente': '' }, 
                   {  'code': 'GR0367D',  'mltm': { 'c':'0', 't': '0'},  'tipo_op': '1',  'img': '../disegni_smeup/NONE.JPG',  'classe': { 'des1':'GR', 'des2': 'VIRTUAL GROUP'},  'descrizione': { 'id':'SUPPORTO GUIDA LATERALE CON DISTANZIALE TENSE - DX', 'des': 'SUPPORTO GUIDA LATERALE CON DISTANZIALE TENSE - DX'},  'misura': 0.00,  'prezzo': -1.00,  'costo': 0.00,  'lastcost': -1.00,  'peso': 0.00,  'peso_medio': 0.00,  'config': '',  'storico': '[]',  'unita': '',  'sorgente': '' }, 
                   {  'code': 'GR0369D',  'mltm': { 'c':'0', 't': '0'},  'tipo_op': '1',  'img': '../disegni_smeup/NONE.JPG',  'classe': { 'des1':'GR', 'des2': 'VIRTUAL GROUP'},  'descrizione': { 'id':'SUPPORTO GUIDA DISASSATO CON DISTANZIALE TENSE - DX', 'des': 'SUPPORTO GUIDA DISASSATO CON DISTANZIALE TENSE - DX'},  'misura': 0.00,  'prezzo': -1.00,  'costo': 0.00,  'lastcost': -1.00,  'peso': 0.00,  'peso_medio': 0.00,  'config': '',  'storico': '[]',  'unita': '',  'sorgente': '' }, 
                   {  'code': 'GR0371D',  'mltm': { 'c':'0', 't': '0'},  'tipo_op': '1',  'img': '../disegni_smeup/NONE.JPG',  'classe': { 'des1':'GR', 'des2': 'VIRTUAL GROUP'},  'descrizione': { 'id':'SUPPORTO GUIDA ACCOPPIATO CON DISTANZIALE TENSE - DX', 'des': 'SUPPORTO GUIDA ACCOPPIATO CON DISTANZIALE TENSE - DX'},  'misura': 0.00,  'prezzo': -1.00,  'costo': 0.00,  'lastcost': -1.00,  'peso': 0.00,  'peso_medio': 0.00,  'config': '',  'storico': '[]',  'unita': '',  'sorgente': '' }, 
                   {  'code': 'GR0358',  'mltm': { 'c':'0', 't': '0'},  'tipo_op': '1',  'img': '../disegni_smeup/NONE.JPG',  'classe': { 'des1':'GR', 'des2': 'VIRTUAL GROUP'},  'descrizione': { 'id':'SUPPORTO SOFFITTO    TENSE', 'des': 'SUPPORTO SOFFITTO    TENSE'},  'misura': 0.00,  'prezzo': -1.00,  'costo': 0.00,  'lastcost': -1.00,  'peso': 0.00,  'peso_medio': 0.00,  'config': '',  'storico': '[]',  'unita': '',  'sorgente': '' }, 
                   {  'code': 'GR0345',  'mltm': { 'c':'0', 't': '0'},  'tipo_op': '1',  'img': '../disegni_smeup/NONE.JPG',  'classe': { 'des1':'GR', 'des2': 'VIRTUAL GROUP'},  'descrizione': { 'id':'GRUPPO FRONTALE VOLANT TENSE', 'des': 'GRUPPO FRONTALE VOLANT TENSE'},  'misura': 0.00,  'prezzo': -1.00,  'costo': 0.00,  'lastcost': -1.00,  'peso': 0.00,  'peso_medio': 0.00,  'config': '',  'storico': '[]',  'unita': '',  'sorgente': '' }, 
                   {  'code': 'GR0344',  'mltm': { 'c':'0', 't': '0'},  'tipo_op': '1',  'img': '../disegni_smeup/NONE.JPG',  'classe': { 'des1':'GR', 'des2': 'VIRTUAL GROUP'},  'descrizione': { 'id':'GRUPPO CASSONETTO CON FRONTALE TENSE', 'des': 'GRUPPO CASSONETTO CON FRONTALE TENSE'},  'misura': 0.00,  'prezzo': -1.00,  'costo': 0.00,  'lastcost': -1.00,  'peso': 0.00,  'peso_medio': 0.00,  'config': '',  'storico': '[]',  'unita': '',  'sorgente': '' }, 
                   {  'code': 'GR0373D',  'mltm': { 'c':'0', 't': '0'},  'tipo_op': '1',  'img': '../disegni_smeup/NONE.JPG',  'classe': { 'des1':'GR', 'des2': 'VIRTUAL GROUP'},  'descrizione': { 'id':'', 'des': ''},  'misura': 0.00,  'prezzo': -1.00,  'costo': 0.00,  'lastcost': -1.00,  'peso': 0.00,  'peso_medio': 0.00,  'config': '',  'storico': '[]',  'unita': '',  'sorgente': '' }, 
                   {  'code': 'GR0372D',  'mltm': { 'c':'0', 't': '0'},  'tipo_op': '1',  'img': '../disegni_smeup/NONE.JPG',  'classe': { 'des1':'GR', 'des2': 'VIRTUAL GROUP'},  'descrizione': { 'id':'GRUPPO GAMBA STANDARD TENSE - DX', 'des': 'GRUPPO GAMBA STANDARD TENSE - DX'},  'misura': 0.00,  'prezzo': -1.00,  'costo': 0.00,  'lastcost': -1.00,  'peso': 0.00,  'peso_medio': 0.00,  'config': '',  'storico': '[]',  'unita': '',  'sorgente': '' }, 
                   {  'code': 'GR0374D',  'mltm': { 'c':'0', 't': '0'},  'tipo_op': '1',  'img': '../disegni_smeup/NONE.JPG',  'classe': { 'des1':'GR', 'des2': 'VIRTUAL GROUP'},  'descrizione': { 'id':'GRUPPO GAMBA TELESCOPICA ZEROGRADI-WGB - DX', 'des': 'GRUPPO GAMBA TELESCOPICA ZEROGRADI-WGB - DX'},  'misura': 0.00,  'prezzo': -1.00,  'costo': 0.00,  'lastcost': -1.00,  'peso': 0.00,  'peso_medio': 0.00,  'config': '',  'storico': '[]',  'unita': '',  'sorgente': '' }, 
                   {  'code': 'GR0357',  'mltm': { 'c':'0', 't': '0'},  'tipo_op': '1',  'img': '../disegni_smeup/NONE.JPG',  'classe': { 'des1':'GR', 'des2': 'VIRTUAL GROUP'},  'descrizione': { 'id':'SUPPORTO PARETE    BASCULANTE TENSE', 'des': 'SUPPORTO PARETE    BASCULANTE TENSE'},  'misura': 0.00,  'prezzo': -1.00,  'costo': 0.00,  'lastcost': -1.00,  'peso': 0.00,  'peso_medio': 0.00,  'config': '',  'storico': '[]',  'unita': '',  'sorgente': '' }, 
                   {  'code': 'GR0374S',  'mltm': { 'c':'0', 't': '0'},  'tipo_op': '1',  'img': '../disegni_smeup/NONE.JPG',  'classe': { 'des1':'GR', 'des2': 'VIRTUAL GROUP'},  'descrizione': { 'id':'GRUPPO GAMBA TELESCOPICA ZEROGRADI-WGB - SX', 'des': 'GRUPPO GAMBA TELESCOPICA ZEROGRADI-WGB - SX'},  'misura': 0.00,  'prezzo': -1.00,  'costo': 0.00,  'lastcost': -1.00,  'peso': 0.00,  'peso_medio': 0.00,  'config': '',  'storico': '[]',  'unita': '',  'sorgente': '' }, 
                   {  'code': 'GR0372S',  'mltm': { 'c':'0', 't': '0'},  'tipo_op': '1',  'img': '../disegni_smeup/NONE.JPG',  'classe': { 'des1':'GR', 'des2': 'VIRTUAL GROUP'},  'descrizione': { 'id':'GRUPPO GAMBA STANDARD TENSE - SX', 'des': 'GRUPPO GAMBA STANDARD TENSE - SX'},  'misura': 0.00,  'prezzo': -1.00,  'costo': 0.00,  'lastcost': -1.00,  'peso': 0.00,  'peso_medio': 0.00,  'config': '',  'storico': '[]',  'unita': '',  'sorgente': '' }, 
                   {  'code': 'GR0373S',  'mltm': { 'c':'0', 't': '0'},  'tipo_op': '1',  'img': '../disegni_smeup/NONE.JPG',  'classe': { 'des1':'GR', 'des2': 'VIRTUAL GROUP'},  'descrizione': { 'id':'GRUPPO GAMBA MONOBLOCCO TENSE - SX', 'des': 'GRUPPO GAMBA MONOBLOCCO TENSE - SX'},  'misura': 0.00,  'prezzo': -1.00,  'costo': 0.00,  'lastcost': -1.00,  'peso': 0.00,  'peso_medio': 0.00,  'config': '',  'storico': '[]',  'unita': '',  'sorgente': '' }, 
                   {  'code': 'GR0365S',  'mltm': { 'c':'0', 't': '0'},  'tipo_op': '1',  'img': '../disegni_smeup/NONE.JPG',  'classe': { 'des1':'GR', 'des2': 'VIRTUAL GROUP'},  'descrizione': { 'id':'SUPPORTO GUIDA SINGOLO CON DISTANZIALE TENSE', 'des': 'SUPPORTO GUIDA SINGOLO CON DISTANZIALE TENSE'},  'misura': 0.00,  'prezzo': -1.00,  'costo': 0.00,  'lastcost': -1.00,  'peso': 0.00,  'peso_medio': 0.00,  'config': '',  'storico': '[]',  'unita': '',  'sorgente': '' }, 
                   {  'code': 'GR0367S',  'mltm': { 'c':'0', 't': '0'},  'tipo_op': '1',  'img': '../disegni_smeup/NONE.JPG',  'classe': { 'des1':'GR', 'des2': 'VIRTUAL GROUP'},  'descrizione': { 'id':'SUPPORTO GUIDA LATERALE CON DISTANZIALE TENSE - SX', 'des': 'SUPPORTO GUIDA LATERALE CON DISTANZIALE TENSE - SX'},  'misura': 0.00,  'prezzo': -1.00,  'costo': 0.00,  'lastcost': -1.00,  'peso': 0.00,  'peso_medio': 0.00,  'config': '',  'storico': '[]',  'unita': '',  'sorgente': '' }, 
                   {  'code': 'GR0369S',  'mltm': { 'c':'0', 't': '0'},  'tipo_op': '1',  'img': '../disegni_smeup/NONE.JPG',  'classe': { 'des1':'GR', 'des2': 'VIRTUAL GROUP'},  'descrizione': { 'id':'SUPPORTO GUIDA DISASSATO CON DISTANZIALE TENSE - SX', 'des': 'SUPPORTO GUIDA DISASSATO CON DISTANZIALE TENSE - SX'},  'misura': 0.00,  'prezzo': -1.00,  'costo': 0.00,  'lastcost': -1.00,  'peso': 0.00,  'peso_medio': 0.00,  'config': '',  'storico': '[]',  'unita': '',  'sorgente': '' }, 
                   {  'code': 'GR0385',  'mltm': { 'c':'0', 't': '0'},  'tipo_op': '1',  'img': '../disegni_smeup/NONE.JPG',  'classe': { 'des1':'GR', 'des2': 'VIRTUAL GROUP'},  'descrizione': { 'id':'SUPPORTO    SOFFITTO FISSO TENSE', 'des': 'SUPPORTO    SOFFITTO FISSO TENSE'},  'misura': 0.00,  'prezzo': -1.00,  'costo': 0.00,  'lastcost': -1.00,  'peso': 0.00,  'peso_medio': 0.00,  'config': '',  'storico': '[]',  'unita': '',  'sorgente': '' }, 
                   {  'code': 'GR0360',  'mltm': { 'c':'0', 't': '0'},  'tipo_op': '1',  'img': '../disegni_smeup/NONE.JPG',  'classe': { 'des1':'GR', 'des2': 'VIRTUAL GROUP'},  'descrizione': { 'id':'SNODO GAMBA SINGOLA TENSE', 'des': 'SNODO GAMBA SINGOLA TENSE'},  'misura': 0.00,  'prezzo': -1.00,  'costo': 0.00,  'lastcost': -1.00,  'peso': 0.00,  'peso_medio': 0.00,  'config': '',  'storico': '[]',  'unita': '',  'sorgente': '' }, 
                   {  'code': 'GR0361',  'mltm': { 'c':'0', 't': '0'},  'tipo_op': '1',  'img': '../disegni_smeup/NONE.JPG',  'classe': { 'des1':'GR', 'des2': 'VIRTUAL GROUP'},  'descrizione': { 'id':'SNODO GAMBA    ACCOPPIATA TENSE', 'des': 'SNODO GAMBA    ACCOPPIATA TENSE'},  'misura': 0.00,  'prezzo': -1.00,  'costo': 0.00,  'lastcost': -1.00,  'peso': 0.00,  'peso_medio': 0.00,  'config': '',  'storico': '[]',  'unita': '',  'sorgente': '' }, 
                   {  'code': 'GR0362',  'mltm': { 'c':'0', 't': '0'},  'tipo_op': '1',  'img': '../disegni_smeup/NONE.JPG',  'classe': { 'des1':'GR', 'des2': 'VIRTUAL GROUP'},  'descrizione': { 'id':'', 'des': ''},  'misura': 0.00,  'prezzo': -1.00,  'costo': 0.00,  'lastcost': -1.00,  'peso': 0.00,  'peso_medio': 0.00,  'config': '',  'storico': '[]',  'unita': '',  'sorgente': '' }, 
                   {  'code': 'GR0371S',  'mltm': { 'c':'0', 't': '0'},  'tipo_op': '1',  'img': '../disegni_smeup/NONE.JPG',  'classe': { 'des1':'GR', 'des2': 'VIRTUAL GROUP'},  'descrizione': { 'id':'SUPPORTO GUIDA ACCOPPIATO CON DISTANZIALE TENSE- SX', 'des': 'SUPPORTO GUIDA ACCOPPIATO CON DISTANZIALE TENSE- SX'},  'misura': 0.00,  'prezzo': -1.00,  'costo': 0.00,  'lastcost': -1.00,  'peso': 0.00,  'peso_medio': 0.00,  'config': '',  'storico': '[]',  'unita': '',  'sorgente': '' }, 
                   {  'code': '',  'mltm': { 'c':'0', 't': '0'},  'tipo_op': '1',  'img': '../disegni_smeup/.png',  'classe': { 'des1':'', 'des2': 'UNKNOWN'},  'descrizione': { 'id':'', 'des': ''},  'misura': 0.00,  'prezzo': -1.00,  'costo': 0.00,  'lastcost': -1.00,  'peso': 0.00,  'peso_medio': 0.00,  'config': '',  'storico': '[]',  'unita': '',  'sorgente': '' }, 
                   {  'code': '272344',  'mltm': { 'c':'0', 't': '0'},  'tipo_op': '1',  'img': '../disegni_smeup/272344.JPG',  'classe': { 'des1':'27', 'des2': 'Kit'},  'descrizione': { 'id':'KIT TAPPI GUIDA DX-SX CON ZIP', 'des': 'TENSE'},  'misura': 0.00,  'prezzo': -1.00,  'costo': 0.00,  'lastcost': -1.00,  'peso': 0.53,  'peso_medio': 0.53,  'config': '',  'storico': '[]',  'unita': 'PZ',  'sorgente': '' }, 
                   {  'code': '272346',  'mltm': { 'c':'0', 't': '0'},  'tipo_op': '1',  'img': '../disegni_smeup/272346.JPG',  'classe': { 'des1':'27', 'des2': 'Kit'},  'descrizione': { 'id':'KIT TAPPI GUIDA DX-SX SENZA ZIP', 'des': 'TENSE'},  'misura': 0.00,  'prezzo': -1.00,  'costo': 0.00,  'lastcost': -1.00,  'peso': 0.42,  'peso_medio': 0.42,  'config': '',  'storico': '[]',  'unita': 'PZ',  'sorgente': '' }, 
                   {  'code': '020120',  'mltm': { 'c':'0', 't': '0'},  'tipo_op': '1',  'img': '../disegni_smeup/020120.JPG',  'classe': { 'des1':'02', 'des2': 'Estrusi plastica'},  'descrizione': { 'id':'PR GUIDA PORTA ZIP', 'des': 'CLICK ZIP guida 38'},  'misura': 0.00,  'prezzo': -1.00,  'costo': 0.00,  'lastcost': -1.00,  'peso': 0.12,  'peso_medio': 0.12,  'config': '',  'storico': '[]',  'unita': 'PZ',  'sorgente': '' }, 
                   {  'code': '010609',  'mltm': { 'c':'0', 't': '0'},  'tipo_op': '1',  'img': '../disegni_smeup/010609.JPG',  'classe': { 'des1':'01', 'des2': 'Estrusi metallici'},  'descrizione': { 'id':'PR GUIDA C-ZIP', 'des': 'ZEROGRADI - WGB'},  'misura': 0.00,  'prezzo': 47.60,  'costo': 9.52,  'lastcost': 0.00,  'peso': 2.38,  'peso_medio': 2.38,  'config': '',  'storico': '[]',  'unita': 'PZ',  'sorgente': '' }, 
                   {  'code': '020095',  'mltm': { 'c':'0', 't': '0'},  'tipo_op': '1',  'img': '../disegni_smeup/020095.JPG',  'classe': { 'des1':'02', 'des2': 'Estrusi plastica'},  'descrizione': { 'id':'PVC COPERTURA SUPERIORE GUIDA', 'des': 'MED VIVA-LUCE-QUADRA'},  'misura': 0.00,  'prezzo': -1.00,  'costo': 0.00,  'lastcost': -1.00,  'peso': 0.00,  'peso_medio': 0.00,  'config': '',  'storico': '[]',  'unita': 'ML',  'sorgente': '' }, 
                   {  'code': '010635',  'mltm': { 'c':'0', 't': '0'},  'tipo_op': '1',  'img': '../disegni_smeup/NONE.JPG',  'classe': { 'des1':'01', 'des2': 'Estrusi metallici'},  'descrizione': { 'id':'PR REGGISTRIP', 'des': 'ZEROGRADI - WGB'},  'misura': 0.00,  'prezzo': 3.20,  'costo': 0.64,  'lastcost': 0.00,  'peso': 0.16,  'peso_medio': 0.16,  'config': '',  'storico': '[]',  'unita': 'PZ',  'sorgente': '' }, 
                   {  'code': '',  'mltm': { 'c':'0', 't': '0'},  'tipo_op': '1',  'img': '../disegni_smeup/.png',  'classe': { 'des1':'', 'des2': 'UNKNOWN'},  'descrizione': { 'id':'', 'des': ''},  'misura': 0.00,  'prezzo': -1.00,  'costo': 0.00,  'lastcost': -1.00,  'peso': 0.00,  'peso_medio': 0.00,  'config': '',  'storico': '[]',  'unita': '',  'sorgente': '' }, 
                   {  'code': '010611',  'mltm': { 'c':'0', 't': '0'},  'tipo_op': '1',  'img': '../disegni_smeup/010611.JPG',  'classe': { 'des1':'01', 'des2': 'Estrusi metallici'},  'descrizione': { 'id':'PR GUIDA SENZA ZIP', 'des': 'ZEROGRADI - WGB'},  'misura': 0.00,  'prezzo': 34.40,  'costo': 6.88,  'lastcost': 0.00,  'peso': 1.72,  'peso_medio': 1.72,  'config': '',  'storico': '[]',  'unita': 'PZ',  'sorgente': '' }, 
                   {  'code': '',  'mltm': { 'c':'0', 't': '0'},  'tipo_op': '1',  'img': '../disegni_smeup/.png',  'classe': { 'des1':'', 'des2': 'UNKNOWN'},  'descrizione': { 'id':'', 'des': ''},  'misura': 0.00,  'prezzo': -1.00,  'costo': 0.00,  'lastcost': -1.00,  'peso': 0.00,  'peso_medio': 0.00,  'config': '',  'storico': '[]',  'unita': '',  'sorgente': '' }, 
                   {  'code': '010616',  'mltm': { 'c':'0', 't': '0'},  'tipo_op': '1',  'img': '../disegni_smeup/010616.JPG',  'classe': { 'des1':'01', 'des2': 'Estrusi metallici'},  'descrizione': { 'id':'PR TETTUCCIO RUOTABILE', 'des': 'ZEROGRADI - WGB'},  'misura': 0.00,  'prezzo': 14.60,  'costo': 2.92,  'lastcost': 0.00,  'peso': 0.73,  'peso_medio': 0.73,  'config': '',  'storico': '[]',  'unita': 'PZ',  'sorgente': '' }, 
                   {  'code': '020117',  'mltm': { 'c':'0', 't': '0'},  'tipo_op': '1',  'img': '../disegni_smeup/020117.JPG',  'classe': { 'des1':'02', 'des2': 'Estrusi plastica'},  'descrizione': { 'id':'GUARNIZIONE A T TPE 5x13 2', 'des': 'P 1a LAMA MED TWIST- NODO - DUCK'},  'misura': 0.00,  'prezzo': -1.00,  'costo': 0.00,  'lastcost': -1.00,  'peso': 0.00,  'peso_medio': 0.00,  'config': '',  'storico': '[]',  'unita': 'ML',  'sorgente': '' }, 
                   {  'code': '020032',  'mltm': { 'c':'0', 't': '0'},  'tipo_op': '1',  'img': '../disegni_smeup/NONE.JPG',  'classe': { 'des1':'02', 'des2': 'Estrusi plastica'},  'descrizione': { 'id':'GUARNIZIONE A PALLONCINO D  8', 'des': 'CLICK ZIP'},  'misura': 0.00,  'prezzo': -1.00,  'costo': 0.00,  'lastcost': -1.00,  'peso': 0.00,  'peso_medio': 0.00,  'config': '',  'storico': '[]',  'unita': 'ML',  'sorgente': '' }, 
                   {  'code': '122246',  'mltm': { 'c':'0', 't': '0'},  'tipo_op': '1',  'img': '../disegni_smeup/122246.JPG',  'classe': { 'des1':'12', 'des2': 'Tagliati laser e inseparabili'},  'descrizione': { 'id':'TAPPO TETTUCCIO', 'des': 'TENSE'},  'misura': 0.00,  'prezzo': -1.00,  'costo': 0.00,  'lastcost': -1.00,  'peso': 0.01,  'peso_medio': 0.01,  'config': '',  'storico': '[]',  'unita': 'PZ',  'sorgente': '' }, 
                   {  'code': '141952',  'mltm': { 'c':'0', 't': '0'},  'tipo_op': '1',  'img': '../disegni_smeup/141952.png',  'classe': { 'des1':'14', 'des2': 'Elementi di fissaggio'},  'descrizione': { 'id':'RIVETTO ALU D 4 8x10 BIANCO', 'des': ''},  'misura': 0.00,  'prezzo': -1.00,  'costo': 0.00,  'lastcost': -1.00,  'peso': 0.00,  'peso_medio': 0.00,  'config': '',  'storico': '[]',  'unita': 'PZ',  'sorgente': '' }, 
                   {  'code': '272347',  'mltm': { 'c':'0', 't': '0'},  'tipo_op': '1',  'img': '../disegni_smeup/272347.JPG',  'classe': { 'des1':'27', 'des2': 'Kit'},  'descrizione': { 'id':'KIT COPPIA SUPPORTI TETTUCCIO', 'des': 'TENSE'},  'misura': 0.00,  'prezzo': -1.00,  'costo': 0.00,  'lastcost': -1.00,  'peso': 0.11,  'peso_medio': 0.11,  'config': '',  'storico': '[]',  'unita': 'PZ',  'sorgente': '' }, 
                   {  'code': '272359',  'mltm': { 'c':'0', 't': '0'},  'tipo_op': '1',  'img': '../disegni_smeup/272359.JPG',  'classe': { 'des1':'27', 'des2': 'Kit'},  'descrizione': { 'id':'KIT SUPPORTINO INTERMEDIO TETTUCCIO', 'des': 'TENSE'},  'misura': 0.00,  'prezzo': -1.00,  'costo': 0.00,  'lastcost': -1.00,  'peso': 0.64,  'peso_medio': 0.64,  'config': '',  'storico': '[]',  'unita': 'PZ',  'sorgente': '' }, 
                   {  'code': '272357',  'mltm': { 'c':'0', 't': '0'},  'tipo_op': '1',  'img': '../disegni_smeup/272357.JPG',  'classe': { 'des1':'27', 'des2': 'Kit'},  'descrizione': { 'id':'KIT ANCORAGGIO GUIDA', 'des': 'TENSE'},  'misura': 0.00,  'prezzo': -1.00,  'costo': 0.00,  'lastcost': -1.00,  'peso': 2.70,  'peso_medio': 2.70,  'config': '',  'storico': '[]',  'unita': 'PZ',  'sorgente': '' }, 
                   {  'code': '131385',  'mltm': { 'c':'0', 't': '0'},  'tipo_op': '1',  'img': '../disegni_smeup/131385.JPG',  'classe': { 'des1':'13', 'des2': 'Lavorati Meccanici'},  'descrizione': { 'id':'PIASTRA ANCORAGGIO GUIDA BASE', 'des': 'TENSE'},  'misura': 0.00,  'prezzo': -1.00,  'costo': 0.00,  'lastcost': -1.00,  'peso': 0.03,  'peso_medio': 0.03,  'config': '',  'storico': '[]',  'unita': 'PZ',  'sorgente': '' }, 
                   {  'code': '140612',  'mltm': { 'c':'0', 't': '0'},  'tipo_op': '1',  'img': '../disegni_smeup/140612.JPG',  'classe': { 'des1':'14', 'des2': 'Elementi di fissaggio'},  'descrizione': { 'id':'VITE TSPEI M 6x16 INOX', 'des': ''},  'misura': 0.00,  'prezzo': -1.00,  'costo': 0.00,  'lastcost': -1.00,  'peso': 0.00,  'peso_medio': 0.00,  'config': '',  'storico': '[]',  'unita': 'PZ',  'sorgente': '' }, 
                   {  'code': '140485',  'mltm': { 'c':'0', 't': '0'},  'tipo_op': '1',  'img': '../disegni_smeup/140485.JPG',  'classe': { 'des1':'14', 'des2': 'Elementi di fissaggio'},  'descrizione': { 'id':'DADO AUTOBLOCCANTE BASSO M 6 INOX', 'des': ''},  'misura': 0.00,  'prezzo': -1.00,  'costo': 0.00,  'lastcost': -1.00,  'peso': 0.00,  'peso_medio': 0.00,  'config': '',  'storico': '[]',  'unita': 'PZ',  'sorgente': '' }, 
                   {  'code': '140522',  'mltm': { 'c':'0', 't': '0'},  'tipo_op': '1',  'img': '../disegni_smeup/140522.JPG',  'classe': { 'des1':'14', 'des2': 'Elementi di fissaggio'},  'descrizione': { 'id':'ROSETTA D 6 4 12 5x1 6 INOX', 'des': ''},  'misura': 0.00,  'prezzo': -1.00,  'costo': 0.00,  'lastcost': -1.00,  'peso': 0.00,  'peso_medio': 0.00,  'config': '',  'storico': '[]',  'unita': 'PZ',  'sorgente': '' }, 
                   {  'code': '',  'mltm': { 'c':'0', 't': '0'},  'tipo_op': '1',  'img': '../disegni_smeup/.png',  'classe': { 'des1':'', 'des2': 'UNKNOWN'},  'descrizione': { 'id':'', 'des': ''},  'misura': 0.00,  'prezzo': -1.00,  'costo': 0.00,  'lastcost': -1.00,  'peso': 0.00,  'peso_medio': 0.00,  'config': '',  'storico': '[]',  'unita': '',  'sorgente': '' }, 
                   {  'code': '131387',  'mltm': { 'c':'0', 't': '0'},  'tipo_op': '1',  'img': '../disegni_smeup/131387.JPG',  'classe': { 'des1':'13', 'des2': 'Lavorati Meccanici'},  'descrizione': { 'id':'PIASTRA GUIDA MENSOLA DISASSATA', 'des': 'TENSE'},  'misura': 0.00,  'prezzo': -1.00,  'costo': 0.00,  'lastcost': -1.00,  'peso': 0.11,  'peso_medio': 0.11,  'config': '',  'storico': '[]',  'unita': 'PZ',  'sorgente': '' }, 
                   {  'code': '',  'mltm': { 'c':'0', 't': '0'},  'tipo_op': '1',  'img': '../disegni_smeup/.png',  'classe': { 'des1':'', 'des2': 'UNKNOWN'},  'descrizione': { 'id':'', 'des': ''},  'misura': 0.00,  'prezzo': -1.00,  'costo': 0.00,  'lastcost': -1.00,  'peso': 0.00,  'peso_medio': 0.00,  'config': '',  'storico': '[]',  'unita': '',  'sorgente': '' }, 
                   {  'code': '',  'mltm': { 'c':'0', 't': '0'},  'tipo_op': '1',  'img': '../disegni_smeup/.png',  'classe': { 'des1':'', 'des2': 'UNKNOWN'},  'descrizione': { 'id':'', 'des': ''},  'misura': 0.00,  'prezzo': -1.00,  'costo': 0.00,  'lastcost': -1.00,  'peso': 0.00,  'peso_medio': 0.00,  'config': '',  'storico': '[]',  'unita': '',  'sorgente': '' }, 
                   {  'code': '',  'mltm': { 'c':'0', 't': '0'},  'tipo_op': '1',  'img': '../disegni_smeup/.png',  'classe': { 'des1':'', 'des2': 'UNKNOWN'},  'descrizione': { 'id':'', 'des': ''},  'misura': 0.00,  'prezzo': -1.00,  'costo': 0.00,  'lastcost': -1.00,  'peso': 0.00,  'peso_medio': 0.00,  'config': '',  'storico': '[]',  'unita': '',  'sorgente': '' }, 
                   {  'code': '',  'mltm': { 'c':'0', 't': '0'},  'tipo_op': '1',  'img': '../disegni_smeup/.png',  'classe': { 'des1':'', 'des2': 'UNKNOWN'},  'descrizione': { 'id':'', 'des': ''},  'misura': 0.00,  'prezzo': -1.00,  'costo': 0.00,  'lastcost': -1.00,  'peso': 0.00,  'peso_medio': 0.00,  'config': '',  'storico': '[]',  'unita': '',  'sorgente': '' }, 
                   {  'code': '131383',  'mltm': { 'c':'0', 't': '0'},  'tipo_op': '1',  'img': '../disegni_smeup/131383.JPG',  'classe': { 'des1':'13', 'des2': 'Lavorati Meccanici'},  'descrizione': { 'id':'PIASTRA ANCORAGGIO GUIDA ACC BASE', 'des': 'TENSE'},  'misura': 0.00,  'prezzo': -1.00,  'costo': 0.00,  'lastcost': -1.00,  'peso': 0.06,  'peso_medio': 0.06,  'config': '',  'storico': '[]',  'unita': 'PZ',  'sorgente': '' }, 
                   {  'code': '',  'mltm': { 'c':'0', 't': '0'},  'tipo_op': '1',  'img': '../disegni_smeup/.png',  'classe': { 'des1':'', 'des2': 'UNKNOWN'},  'descrizione': { 'id':'', 'des': ''},  'misura': 0.00,  'prezzo': -1.00,  'costo': 0.00,  'lastcost': -1.00,  'peso': 0.00,  'peso_medio': 0.00,  'config': '',  'storico': '[]',  'unita': '',  'sorgente': '' }, 
                   {  'code': '',  'mltm': { 'c':'0', 't': '0'},  'tipo_op': '1',  'img': '../disegni_smeup/.png',  'classe': { 'des1':'', 'des2': 'UNKNOWN'},  'descrizione': { 'id':'', 'des': ''},  'misura': 0.00,  'prezzo': -1.00,  'costo': 0.00,  'lastcost': -1.00,  'peso': 0.00,  'peso_medio': 0.00,  'config': '',  'storico': '[]',  'unita': '',  'sorgente': '' }, 
                   {  'code': '',  'mltm': { 'c':'0', 't': '0'},  'tipo_op': '1',  'img': '../disegni_smeup/.png',  'classe': { 'des1':'', 'des2': 'UNKNOWN'},  'descrizione': { 'id':'', 'des': ''},  'misura': 0.00,  'prezzo': -1.00,  'costo': 0.00,  'lastcost': -1.00,  'peso': 0.00,  'peso_medio': 0.00,  'config': '',  'storico': '[]',  'unita': '',  'sorgente': '' }, 
                   {  'code': '',  'mltm': { 'c':'0', 't': '0'},  'tipo_op': '1',  'img': '../disegni_smeup/.png',  'classe': { 'des1':'', 'des2': 'UNKNOWN'},  'descrizione': { 'id':'', 'des': ''},  'misura': 0.00,  'prezzo': -1.00,  'costo': 0.00,  'lastcost': -1.00,  'peso': 0.00,  'peso_medio': 0.00,  'config': '',  'storico': '[]',  'unita': '',  'sorgente': '' }, 
                   {  'code': '131386',  'mltm': { 'c':'0', 't': '0'},  'tipo_op': '1',  'img': '../disegni_smeup/131386.JPG',  'classe': { 'des1':'13', 'des2': 'Lavorati Meccanici'},  'descrizione': { 'id':'PIASTRA GUIDA MENSOLA ANGOLARE', 'des': 'TENSE'},  'misura': 0.00,  'prezzo': -1.00,  'costo': 0.00,  'lastcost': -1.00,  'peso': 0.14,  'peso_medio': 0.14,  'config': '',  'storico': '[]',  'unita': 'PZ',  'sorgente': '' }, 
                   {  'code': '140709',  'mltm': { 'c':'0', 't': '0'},  'tipo_op': '1',  'img': '../disegni_smeup/140709.JPG',  'classe': { 'des1':'14', 'des2': 'Elementi di fissaggio'},  'descrizione': { 'id':'VITE TE M 6x16 INOX', 'des': ''},  'misura': 0.00,  'prezzo': -1.00,  'costo': 0.00,  'lastcost': -1.00,  'peso': 0.00,  'peso_medio': 0.00,  'config': '',  'storico': '[]',  'unita': 'PZ',  'sorgente': '' }, 
                   {  'code': '',  'mltm': { 'c':'0', 't': '0'},  'tipo_op': '1',  'img': '../disegni_smeup/.png',  'classe': { 'des1':'', 'des2': 'UNKNOWN'},  'descrizione': { 'id':'', 'des': ''},  'misura': 0.00,  'prezzo': -1.00,  'costo': 0.00,  'lastcost': -1.00,  'peso': 0.00,  'peso_medio': 0.00,  'config': '',  'storico': '[]',  'unita': '',  'sorgente': '' }, 
                   {  'code': '',  'mltm': { 'c':'0', 't': '0'},  'tipo_op': '1',  'img': '../disegni_smeup/.png',  'classe': { 'des1':'', 'des2': 'UNKNOWN'},  'descrizione': { 'id':'', 'des': ''},  'misura': 0.00,  'prezzo': -1.00,  'costo': 0.00,  'lastcost': -1.00,  'peso': 0.00,  'peso_medio': 0.00,  'config': '',  'storico': '[]',  'unita': '',  'sorgente': '' }, 
                   {  'code': 'GR0365B',  'mltm': { 'c':'0', 't': '0'},  'tipo_op': '1',  'img': '../disegni_smeup/NONE.JPG',  'classe': { 'des1':'GR', 'des2': 'VIRTUAL GROUP'},  'descrizione': { 'id':'SUPPORTO    GUIDA SINGOLO CON DISTANZIALE TENSE', 'des': 'SUPPORTO    GUIDA SINGOLO CON DISTANZIALE TENSE'},  'misura': 0.00,  'prezzo': -1.00,  'costo': 0.00,  'lastcost': -1.00,  'peso': 0.00,  'peso_medio': 0.00,  'config': '',  'storico': '[]',  'unita': '',  'sorgente': '' }, 
                   {  'code': '010344',  'mltm': { 'c':'0', 't': '0'},  'tipo_op': '1',  'img': '../disegni_smeup/010344.JPG',  'classe': { 'des1':'01', 'des2': 'Estrusi metallici'},  'descrizione': { 'id':'PR DISTANZ  SUPPORTO', 'des': 'ZEROGRADI'},  'misura': 0.00,  'prezzo': 13.00,  'costo': 2.60,  'lastcost': 0.00,  'peso': 0.65,  'peso_medio': 0.65,  'config': '',  'storico': '[]',  'unita': 'PZ',  'sorgente': '' }, 
                   {  'code': 'GR0367B',  'mltm': { 'c':'0', 't': '0'},  'tipo_op': '1',  'img': '../disegni_smeup/NONE.JPG',  'classe': { 'des1':'GR', 'des2': 'VIRTUAL GROUP'},  'descrizione': { 'id':'SUPPORTO    GUIDA LATERALE CON DISTANZIALE TENSE', 'des': 'SUPPORTO    GUIDA LATERALE CON DISTANZIALE TENSE'},  'misura': 0.00,  'prezzo': -1.00,  'costo': 0.00,  'lastcost': -1.00,  'peso': 0.00,  'peso_medio': 0.00,  'config': '',  'storico': '[]',  'unita': '',  'sorgente': '' }, 
                   {  'code': '',  'mltm': { 'c':'0', 't': '0'},  'tipo_op': '1',  'img': '../disegni_smeup/.png',  'classe': { 'des1':'', 'des2': 'UNKNOWN'},  'descrizione': { 'id':'', 'des': ''},  'misura': 0.00,  'prezzo': -1.00,  'costo': 0.00,  'lastcost': -1.00,  'peso': 0.00,  'peso_medio': 0.00,  'config': '',  'storico': '[]',  'unita': '',  'sorgente': '' }, 
                   {  'code': 'GR0369B',  'mltm': { 'c':'0', 't': '0'},  'tipo_op': '1',  'img': '../disegni_smeup/NONE.JPG',  'classe': { 'des1':'GR', 'des2': 'VIRTUAL GROUP'},  'descrizione': { 'id':'SUPPORTO    GUIDA DISASSATO CON DISTANZIALE TENSE', 'des': 'SUPPORTO    GUIDA DISASSATO CON DISTANZIALE TENSE'},  'misura': 0.00,  'prezzo': -1.00,  'costo': 0.00,  'lastcost': -1.00,  'peso': 0.00,  'peso_medio': 0.00,  'config': '',  'storico': '[]',  'unita': '',  'sorgente': '' }, 
                   {  'code': '',  'mltm': { 'c':'0', 't': '0'},  'tipo_op': '1',  'img': '../disegni_smeup/.png',  'classe': { 'des1':'', 'des2': 'UNKNOWN'},  'descrizione': { 'id':'', 'des': ''},  'misura': 0.00,  'prezzo': -1.00,  'costo': 0.00,  'lastcost': -1.00,  'peso': 0.00,  'peso_medio': 0.00,  'config': '',  'storico': '[]',  'unita': '',  'sorgente': '' }, 
                   {  'code': 'GR0371B',  'mltm': { 'c':'0', 't': '0'},  'tipo_op': '1',  'img': '../disegni_smeup/NONE.JPG',  'classe': { 'des1':'GR', 'des2': 'VIRTUAL GROUP'},  'descrizione': { 'id':'SUPPORTO    GUIDA ACCOPPIATO CON DISTANZIALE TENSE', 'des': 'SUPPORTO    GUIDA ACCOPPIATO CON DISTANZIALE TENSE'},  'misura': 0.00,  'prezzo': -1.00,  'costo': 0.00,  'lastcost': -1.00,  'peso': 0.00,  'peso_medio': 0.00,  'config': '',  'storico': '[]',  'unita': '',  'sorgente': '' }, 
                   {  'code': '',  'mltm': { 'c':'0', 't': '0'},  'tipo_op': '1',  'img': '../disegni_smeup/.png',  'classe': { 'des1':'', 'des2': 'UNKNOWN'},  'descrizione': { 'id':'', 'des': ''},  'misura': 0.00,  'prezzo': -1.00,  'costo': 0.00,  'lastcost': -1.00,  'peso': 0.00,  'peso_medio': 0.00,  'config': '',  'storico': '[]',  'unita': '',  'sorgente': '' }, 
                   {  'code': '272350',  'mltm': { 'c':'0', 't': '0'},  'tipo_op': '1',  'img': '../disegni_smeup/272350.JPG',  'classe': { 'des1':'27', 'des2': 'Kit'},  'descrizione': { 'id':'KIT SUPPORTO SOFFITTO', 'des': 'TENSE'},  'misura': 0.00,  'prezzo': -1.00,  'costo': 0.00,  'lastcost': -1.00,  'peso': 2.65,  'peso_medio': 2.65,  'config': '',  'storico': '[]',  'unita': 'PZ',  'sorgente': '' }, 
                   {  'code': '272349',  'mltm': { 'c':'0', 't': '0'},  'tipo_op': '1',  'img': '../disegni_smeup/272349.JPG',  'classe': { 'des1':'27', 'des2': 'Kit'},  'descrizione': { 'id':'KIT COPPIA SUPPORTO PARETE ROTABILE', 'des': 'TENSE'},  'misura': 0.00,  'prezzo': -1.00,  'costo': 0.00,  'lastcost': -1.00,  'peso': 0.95,  'peso_medio': 0.95,  'config': '',  'storico': '[]',  'unita': 'PZ',  'sorgente': '' }, 
                   {  'code': '130186',  'mltm': { 'c':'0', 't': '0'},  'tipo_op': '1',  'img': '../disegni_smeup/130186.JPG',  'classe': { 'des1':'13', 'des2': 'Lavorati Meccanici'},  'descrizione': { 'id':'PIASTRINO 80x20x6 INOX', 'des': ''},  'misura': 0.00,  'prezzo': -1.00,  'costo': 0.00,  'lastcost': -1.00,  'peso': 0.00,  'peso_medio': 0.00,  'config': '',  'storico': '[]',  'unita': 'PZ',  'sorgente': '' }, 
                   {  'code': '140707',  'mltm': { 'c':'0', 't': '0'},  'tipo_op': '1',  'img': '../disegni_smeup/NONE.JPG',  'classe': { 'des1':'14', 'des2': 'Elementi di fissaggio'},  'descrizione': { 'id':'VITE TSPEI M 8x18 INOX', 'des': ''},  'misura': 0.00,  'prezzo': -1.00,  'costo': 0.00,  'lastcost': -1.00,  'peso': 0.00,  'peso_medio': 0.00,  'config': '',  'storico': '[]',  'unita': 'PZ',  'sorgente': '' }, 
                   {  'code': '272400',  'mltm': { 'c':'0', 't': '0'},  'tipo_op': '1',  'img': '../disegni_smeup/272400.JPG',  'classe': { 'des1':'27', 'des2': 'Kit'},  'descrizione': { 'id':'KIT COPPIA TAPPI VOLANT', 'des': 'TENSE'},  'misura': 0.00,  'prezzo': -1.00,  'costo': 0.00,  'lastcost': -1.00,  'peso': 0.90,  'peso_medio': 0.90,  'config': '',  'storico': '[]',  'unita': 'PZ',  'sorgente': '' }, 
                   {  'code': '272181',  'mltm': { 'c':'0', 't': '0'},  'tipo_op': '1',  'img': '../disegni_smeup/272181.JPG',  'classe': { 'des1':'27', 'des2': 'Kit'},  'descrizione': { 'id':'BATTERIA OXIMO WIREFREE', 'des': '9027177'},  'misura': 0.00,  'prezzo': -1.00,  'costo': 0.00,  'lastcost': -1.00,  'peso': 0.00,  'peso_medio': 0.00,  'config': '',  'storico': '[]',  'unita': 'PZ',  'sorgente': '' }, 
                   {  'code': '140706',  'mltm': { 'c':'0', 't': '0'},  'tipo_op': '1',  'img': '../disegni_smeup/140706.JPG',  'classe': { 'des1':'14', 'des2': 'Elementi di fissaggio'},  'descrizione': { 'id':'AUTOPERFORANTE TCB 3 9x16 ZINCATA', 'des': ''},  'misura': 0.00,  'prezzo': -1.00,  'costo': 0.00,  'lastcost': -1.00,  'peso': 0.00,  'peso_medio': 0.00,  'config': '',  'storico': '[]',  'unita': 'PZ',  'sorgente': '' }, 
                   {  'code': '210262',  'mltm': { 'c':'0', 't': '0'},  'tipo_op': '1',  'img': '../disegni_smeup/210262.JPG',  'classe': { 'des1':'21', 'des2': 'Motori'},  'descrizione': { 'id':'TRASCINAT  SAGOMATO SOMFY P RULL', 'des': 'D 49 VOLANT'},  'misura': 0.00,  'prezzo': -1.00,  'costo': 0.00,  'lastcost': -1.00,  'peso': 0.00,  'peso_medio': 0.00,  'config': '',  'storico': '[]',  'unita': 'PZ',  'sorgente': '' }, 
                   {  'code': '210263',  'mltm': { 'c':'0', 't': '0'},  'tipo_op': '1',  'img': '../disegni_smeup/210263.JPG',  'classe': { 'des1':'21', 'des2': 'Motori'},  'descrizione': { 'id':'CORONA D 49', 'des': ''},  'misura': 0.00,  'prezzo': -1.00,  'costo': 0.00,  'lastcost': -1.00,  'peso': 0.00,  'peso_medio': 0.00,  'config': '',  'storico': '[]',  'unita': 'PZ',  'sorgente': '' }, 
                   {  'code': '210353',  'mltm': { 'c':'0', 't': '0'},  'tipo_op': '1',  'img': '../disegni_smeup/210353.JPG',  'classe': { 'des1':'21', 'des2': 'Motori'},  'descrizione': { 'id':'MOT SUNEA 40 SOLAR IO 10 12', 'des': '1241887'},  'misura': 0.00,  'prezzo': -1.00,  'costo': 0.00,  'lastcost': -1.00,  'peso': 0.00,  'peso_medio': 0.00,  'config': '',  'storico': '[]',  'unita': 'PZ',  'sorgente': '' }, 
                   {  'code': '272183',  'mltm': { 'c':'0', 't': '0'},  'tipo_op': '1',  'img': '../disegni_smeup/272183.JPG',  'classe': { 'des1':'27', 'des2': 'Kit'},  'descrizione': { 'id':'PANNELLO SOLARE 3 2W-UNI', 'des': '9028368'},  'misura': 0.00,  'prezzo': -1.00,  'costo': 0.00,  'lastcost': -1.00,  'peso': 0.00,  'peso_medio': 0.00,  'config': '',  'storico': '[]',  'unita': 'PZ',  'sorgente': '' }, 
                   {  'code': '111431',  'mltm': { 'c':'0', 't': '0'},  'tipo_op': '1',  'img': '../disegni_smeup/111431.JPG',  'classe': { 'des1':'11', 'des2': 'Stampati plastica'},  'descrizione': { 'id':'TAPPO COPERTURA TYPE-C', 'des': ''},  'misura': 0.00,  'prezzo': -1.00,  'costo': 0.00,  'lastcost': -1.00,  'peso': 0.00,  'peso_medio': 0.00,  'config': '',  'storico': '[]',  'unita': 'PZ',  'sorgente': '' }, 
                   {  'code': '010451',  'mltm': { 'c':'0', 't': '0'},  'tipo_op': '1',  'img': '../disegni_smeup/010451.JPG',  'classe': { 'des1':'01', 'des2': 'Estrusi metallici'},  'descrizione': { 'id':'PR FRONTALINO RULLO', 'des': 'TXT'},  'misura': 0.00,  'prezzo': 11.20,  'costo': 2.24,  'lastcost': 0.00,  'peso': 0.56,  'peso_medio': 0.56,  'config': '',  'storico': '[]',  'unita': 'PZ',  'sorgente': '' }, 
                   {  'code': '111179',  'mltm': { 'c':'0', 't': '0'},  'tipo_op': '1',  'img': '../disegni_smeup/111179.JPG',  'classe': { 'des1':'11', 'des2': 'Stampati plastica'},  'descrizione': { 'id':'TAPPINO FRONTALINO ROLL ', 'des': 'TXT'},  'misura': 0.00,  'prezzo': -1.00,  'costo': 0.00,  'lastcost': -1.00,  'peso': 0.01,  'peso_medio': 0.01,  'config': '',  'storico': '[]',  'unita': 'PZ',  'sorgente': '' }, 
                   {  'code': '090139',  'mltm': { 'c':'0', 't': '0'},  'tipo_op': '1',  'img': '../disegni_smeup/090139.JPG',  'classe': { 'des1':'09', 'des2': 'Mozziconi'},  'descrizione': { 'id':'PESO ZAVORRA P TF 16X10x600', 'des': 'TXT'},  'misura': 0.00,  'prezzo': -1.00,  'costo': 0.00,  'lastcost': -1.00,  'peso': 0.00,  'peso_medio': 0.00,  'config': '',  'storico': '[]',  'unita': 'PZ',  'sorgente': '' }, 
                   {  'code': '320052',  'mltm': { 'c':'0', 't': '0'},  'tipo_op': '1',  'img': '../disegni_smeup/320052.JPG',  'classe': { 'des1':'32', 'des2': 'Commerciali'},  'descrizione': { 'id':'CALOTTA D 49 D 12', 'des': ''},  'misura': 0.00,  'prezzo': -1.00,  'costo': 0.00,  'lastcost': -1.00,  'peso': 0.00,  'peso_medio': 0.00,  'config': '',  'storico': '[]',  'unita': 'PZ',  'sorgente': '' }, 
                   {  'code': '010467',  'mltm': { 'c':'0', 't': '0'},  'tipo_op': '1',  'img': '../disegni_smeup/010467.JPG',  'classe': { 'des1':'01', 'des2': 'Estrusi metallici'},  'descrizione': { 'id':'PR RULLO  49 SP  3 OGIVATO', 'des': ''},  'misura': 0.00,  'prezzo': 31.40,  'costo': 6.28,  'lastcost': 0.00,  'peso': 1.57,  'peso_medio': 1.57,  'config': '',  'storico': '[]',  'unita': 'PZ',  'sorgente': '' }, 
                   {  'code': '020069',  'mltm': { 'c':'0', 't': '0'},  'tipo_op': '1',  'img': '../disegni_smeup/020069.JPG',  'classe': { 'des1':'02', 'des2': 'Estrusi plastica'},  'descrizione': { 'id':'SPAZZOLINO 4 8 X 5 NERO supp  10mm', 'des': 'CLICK-TXT-NODO-13Q-11QJ-CABLE'},  'misura': 0.00,  'prezzo': -1.00,  'costo': 0.00,  'lastcost': -1.00,  'peso': 0.00,  'peso_medio': 0.00,  'config': '',  'storico': '[]',  'unita': 'ML',  'sorgente': '' }, 
                   {  'code': '010636',  'mltm': { 'c':'0', 't': '0'},  'tipo_op': '1',  'img': '../disegni_smeup/010636.JPG',  'classe': { 'des1':'01', 'des2': 'Estrusi metallici'},  'descrizione': { 'id':'PR CASSONETTO PORTANTE VOLANT D49', 'des': 'ZEROGRADI - WGB'},  'misura': 0.00,  'prezzo': 26.80,  'costo': 5.36,  'lastcost': 0.00,  'peso': 1.34,  'peso_medio': 1.34,  'config': '',  'storico': '[]',  'unita': 'PZ',  'sorgente': '' }, 
                   {  'code': '010633',  'mltm': { 'c':'0', 't': '0'},  'tipo_op': '1',  'img': '../disegni_smeup/010633.JPG',  'classe': { 'des1':'01', 'des2': 'Estrusi metallici'},  'descrizione': { 'id':'PR COVER CASSONETTO VOLANT D49', 'des': 'ZEROGRADI - WGB'},  'misura': 0.00,  'prezzo': 27.80,  'costo': 5.56,  'lastcost': 0.00,  'peso': 1.39,  'peso_medio': 1.39,  'config': '',  'storico': '[]',  'unita': 'PZ',  'sorgente': '' }, 
                   {  'code': 'TS_TELO',  'mltm': { 'c':'0', 't': '0'},  'tipo_op': '1',  'img': '../disegni_smeup/TS_TELO.JPG',  'classe': { 'des1':'TS', 'des2': 'TENDE DA SOLE'},  'descrizione': { 'id':'TELO DA ASSEMBLARE SU TENDA', 'des': ''},  'misura': 0.00,  'prezzo': -1.00,  'costo': 0.00,  'lastcost': -1.00,  'peso': 0.00,  'peso_medio': 0.00,  'config': '',  'storico': '[]',  'unita': 'PZ',  'sorgente': '' }, 
                   {  'code': 'GR0348',  'mltm': { 'c':'0', 't': '0'},  'tipo_op': '1',  'img': '../disegni_smeup/NONE.JPG',  'classe': { 'des1':'GR', 'des2': 'VIRTUAL GROUP'},  'descrizione': { 'id':'GRUPPO RULLO AVVOLGITORE TENSE', 'des': 'GRUPPO RULLO AVVOLGITORE TENSE'},  'misura': 0.00,  'prezzo': -1.00,  'costo': 0.00,  'lastcost': -1.00,  'peso': 0.00,  'peso_medio': 0.00,  'config': '',  'storico': '[]',  'unita': '',  'sorgente': '' }, 
                   {  'code': '020154',  'mltm': { 'c':'0', 't': '0'},  'tipo_op': '1',  'img': '../disegni_smeup/020154.JPG',  'classe': { 'des1':'02', 'des2': 'Estrusi plastica'},  'descrizione': { 'id':'BIADESIVO H 15mm SP 0 64mm GPH-060', 'des': 'GRIGIO GLISSE R'},  'misura': 0.00,  'prezzo': -1.00,  'costo': 0.00,  'lastcost': -1.00,  'peso': 0.00,  'peso_medio': 0.00,  'config': '',  'storico': '[]',  'unita': 'ML',  'sorgente': '' }, 
                   {  'code': '020165',  'mltm': { 'c':'0', 't': '0'},  'tipo_op': '1',  'img': '../disegni_smeup/020165.JPG',  'classe': { 'des1':'02', 'des2': 'Estrusi plastica'},  'descrizione': { 'id':'CLIP FERMA LED', 'des': 'CLICK ZIP'},  'misura': 0.00,  'prezzo': -1.00,  'costo': 0.00,  'lastcost': -1.00,  'peso': 0.06,  'peso_medio': 0.06,  'config': '',  'storico': '[]',  'unita': 'PZ',  'sorgente': '' }, 
                   {  'code': '',  'mltm': { 'c':'0', 't': '0'},  'tipo_op': '1',  'img': '../disegni_smeup/.png',  'classe': { 'des1':'', 'des2': 'UNKNOWN'},  'descrizione': { 'id':'', 'des': ''},  'misura': 0.00,  'prezzo': -1.00,  'costo': 0.00,  'lastcost': -1.00,  'peso': 0.00,  'peso_medio': 0.00,  'config': '',  'storico': '[]',  'unita': '',  'sorgente': '' }, 
                   {  'code': '020183',  'mltm': { 'c':'0', 't': '0'},  'tipo_op': '1',  'img': '../disegni_smeup/020183.JPG',  'classe': { 'des1':'02', 'des2': 'Estrusi plastica'},  'descrizione': { 'id':'GUARNIZIONE ROMPIACQUA', 'des': 'TENSE'},  'misura': 0.00,  'prezzo': -1.00,  'costo': 0.00,  'lastcost': -1.00,  'peso': 0.06,  'peso_medio': 0.06,  'config': '',  'storico': '[]',  'unita': 'ML',  'sorgente': '' }, 
                   {  'code': '272343',  'mltm': { 'c':'0', 't': '0'},  'tipo_op': '1',  'img': '../disegni_smeup/272343.JPG',  'classe': { 'des1':'27', 'des2': 'Kit'},  'descrizione': { 'id':'KIT COPPIA TESTATE E TAPPI FRONTALE', 'des': 'TENSE'},  'misura': 0.00,  'prezzo': -1.00,  'costo': 0.00,  'lastcost': -1.00,  'peso': 2.19,  'peso_medio': 2.19,  'config': '',  'storico': '[]',  'unita': 'PZ',  'sorgente': '' }, 
                   {  'code': '122239',  'mltm': { 'c':'0', 't': '0'},  'tipo_op': '1',  'img': '../disegni_smeup/122239.JPG',  'classe': { 'des1':'12', 'des2': 'Tagliati laser e inseparabili'},  'descrizione': { 'id':'PIASTRINO 60X8X4 FORI M5', 'des': 'TENSE'},  'misura': 0.00,  'prezzo': -1.00,  'costo': 0.00,  'lastcost': -1.00,  'peso': 0.01,  'peso_medio': 0.01,  'config': '',  'storico': '[]',  'unita': 'PZ',  'sorgente': '' }, 
                   {  'code': '320111',  'mltm': { 'c':'0', 't': '0'},  'tipo_op': '1',  'img': '../disegni_smeup/320111.JPG',  'classe': { 'des1':'11', 'des2': 'Stampati plastica'},  'descrizione': { 'id':'PIEDINO ADESIVO PARACOLPI 12 7x3 5', 'des': 'TENSE'},  'misura': 0.00,  'prezzo': -1.00,  'costo': 0.00,  'lastcost': -1.00,  'peso': 0.00,  'peso_medio': 0.00,  'config': '',  'storico': '[]',  'unita': 'PZ',  'sorgente': '' }, 
                   {  'code': '010638',  'mltm': { 'c':'0', 't': '0'},  'tipo_op': '1',  'img': '../disegni_smeup/010638.JPG',  'classe': { 'des1':'01', 'des2': 'Estrusi metallici'},  'descrizione': { 'id':'PR CASSONETTO INSERIBILE SUPERIORE', 'des': 'ZEROGRADI - WGB'},  'misura': 0.00,  'prezzo': 33.40,  'costo': 6.68,  'lastcost': 0.00,  'peso': 1.67,  'peso_medio': 1.67,  'config': '',  'storico': '[]',  'unita': 'PZ',  'sorgente': '' }, 
                   {  'code': '010627',  'mltm': { 'c':'0', 't': '0'},  'tipo_op': '1',  'img': '../disegni_smeup/010627.JPG',  'classe': { 'des1':'01', 'des2': 'Estrusi metallici'},  'descrizione': { 'id':'PR CASSONETTO MONOBLOCCO PORTANTE', 'des': 'ZEROGRADI - WGB'},  'misura': 0.00,  'prezzo': 98.20,  'costo': 19.64,  'lastcost': 0.00,  'peso': 4.91,  'peso_medio': 4.91,  'config': '',  'storico': '[]',  'unita': 'PZ',  'sorgente': '' }, 
                   {  'code': '010628',  'mltm': { 'c':'0', 't': '0'},  'tipo_op': '1',  'img': '../disegni_smeup/010628.JPG',  'classe': { 'des1':'01', 'des2': 'Estrusi metallici'},  'descrizione': { 'id':'PR CHIUSURA CASSONETTO PORTA LED', 'des': 'ZEROGRADI - WGB'},  'misura': 0.00,  'prezzo': 9.40,  'costo': 1.88,  'lastcost': 0.00,  'peso': 0.47,  'peso_medio': 0.47,  'config': '',  'storico': '[]',  'unita': 'PZ',  'sorgente': '' }, 
                   {  'code': '010634',  'mltm': { 'c':'0', 't': '0'},  'tipo_op': '1',  'img': '../disegni_smeup/010634.JPG',  'classe': { 'des1':'01', 'des2': 'Estrusi metallici'},  'descrizione': { 'id':'PR FRONTALE AGGANCIABILE', 'des': 'ZEROGRADI - WGB'},  'misura': 0.00,  'prezzo': 61.20,  'costo': 12.24,  'lastcost': 0.00,  'peso': 3.06,  'peso_medio': 3.06,  'config': '',  'storico': '[]',  'unita': 'PZ',  'sorgente': '' }, 
                   {  'code': '010630',  'mltm': { 'c':'0', 't': '0'},  'tipo_op': '1',  'img': '../disegni_smeup/010630.JPG',  'classe': { 'des1':'01', 'des2': 'Estrusi metallici'},  'descrizione': { 'id':'PR MONOOGIVA ANCORABILE', 'des': 'ZEROGRADI - WGB'},  'misura': 0.00,  'prezzo': 6.80,  'costo': 1.36,  'lastcost': 0.00,  'peso': 0.34,  'peso_medio': 0.34,  'config': '',  'storico': '[]',  'unita': 'PZ',  'sorgente': '' }, 
                   {  'code': '010631',  'mltm': { 'c':'0', 't': '0'},  'tipo_op': '1',  'img': '../disegni_smeup/010631.JPG',  'classe': { 'des1':'01', 'des2': 'Estrusi metallici'},  'descrizione': { 'id':'PR PROLUNGA GUARNIZIONE ROMPIACQUA', 'des': 'ZEROGRADI - WGB'},  'misura': 0.00,  'prezzo': 7.80,  'costo': 1.56,  'lastcost': 0.00,  'peso': 0.39,  'peso_medio': 0.39,  'config': '',  'storico': '[]',  'unita': 'PZ',  'sorgente': '' }, 
                   {  'code': '320051',  'mltm': { 'c':'0', 't': '0'},  'tipo_op': '1',  'img': '../disegni_smeup/320051.JPG',  'classe': { 'des1':'32', 'des2': 'Commerciali'},  'descrizione': { 'id':'PROTEGGI TELO 100x242x1 PTFE C BIAD', 'des': 'TXT'},  'misura': 0.00,  'prezzo': -1.00,  'costo': 0.00,  'lastcost': -1.00,  'peso': 0.04,  'peso_medio': 0.04,  'config': '',  'storico': '[]',  'unita': 'PZ',  'sorgente': '' }, 
                   {  'code': '020145',  'mltm': { 'c':'0', 't': '0'},  'tipo_op': '1',  'img': '../disegni_smeup/020145.JPG',  'classe': { 'des1':'02', 'des2': 'Estrusi plastica'},  'descrizione': { 'id':'PR SALVATELO PROFILATO ESTRUSO', 'des': 'TXT'},  'misura': 0.00,  'prezzo': -1.00,  'costo': 0.00,  'lastcost': -1.00,  'peso': 0.08,  'peso_medio': 0.08,  'config': '',  'storico': '[]',  'unita': 'PZ',  'sorgente': '' }, 
                   {  'code': '020052',  'mltm': { 'c':'0', 't': '0'},  'tipo_op': '1',  'img': '../disegni_smeup/020052.JPG',  'classe': { 'des1':'02', 'des2': 'Estrusi plastica'},  'descrizione': { 'id':'SPAZZOLINO 4 8 X 15 NERO', 'des': '11-13  DIM  TOLO E TEKA'},  'misura': 0.00,  'prezzo': -1.00,  'costo': 0.00,  'lastcost': -1.00,  'peso': 0.00,  'peso_medio': 0.00,  'config': '',  'storico': '[]',  'unita': 'ML',  'sorgente': '' }, 
                   {  'code': '090364',  'mltm': { 'c':'0', 't': '0'},  'tipo_op': '1',  'img': '../disegni_smeup/090364.JPG',  'classe': { 'des1':'09', 'des2': 'Mozziconi'},  'descrizione': { 'id':'SUPPORTO CASSONETTO SUPERIORE', 'des': 'TENSE'},  'misura': 0.00,  'prezzo': -1.00,  'costo': 0.00,  'lastcost': -1.00,  'peso': 0.10,  'peso_medio': 0.10,  'config': '',  'storico': '[]',  'unita': 'PZ',  'sorgente': '' }, 
                   {  'code': '146409',  'mltm': { 'c':'0', 't': '0'},  'tipo_op': '1',  'img': '../disegni_smeup/NONE.JPG',  'classe': { 'des1':'14', 'des2': 'Elementi di fissaggio'},  'descrizione': { 'id':'VITE TC TORX M 5x12 INOX TRILOBATA', 'des': ''},  'misura': 0.00,  'prezzo': -1.00,  'costo': 0.00,  'lastcost': -1.00,  'peso': 0.00,  'peso_medio': 0.00,  'config': '',  'storico': '[]',  'unita': 'PZ',  'sorgente': '' }, 
                   {  'code': '140769',  'mltm': { 'c':'0', 't': '0'},  'tipo_op': '1',  'img': '../disegni_smeup/140769.JPG',  'classe': { 'des1':'14', 'des2': 'Elementi di fissaggio'},  'descrizione': { 'id':'VITE TCEI M 5x10 INOX', 'des': ''},  'misura': 0.00,  'prezzo': -1.00,  'costo': 0.00,  'lastcost': -1.00,  'peso': 0.00,  'peso_medio': 0.00,  'config': '',  'storico': '[]',  'unita': 'PZ',  'sorgente': '' }, 
                   {  'code': '146428',  'mltm': { 'c':'0', 't': '0'},  'tipo_op': '1',  'img': '../disegni_smeup/NONE.JPG',  'classe': { 'des1':'14', 'des2': 'Elementi di fissaggio'},  'descrizione': { 'id':'VITE TRILOBATA TSPEI M5x12 INOX', 'des': ''},  'misura': 0.00,  'prezzo': -1.00,  'costo': 0.00,  'lastcost': -1.00,  'peso': 0.00,  'peso_medio': 0.00,  'config': '',  'storico': '[]',  'unita': 'PZ',  'sorgente': '' }, 
                   {  'code': '146299',  'mltm': { 'c':'0', 't': '0'},  'tipo_op': '1',  'img': '../disegni_smeup/146299.JPG',  'classe': { 'des1':'14', 'des2': 'Elementi di fissaggio'},  'descrizione': { 'id':'VITE TSPEI M 5x8 INOX', 'des': 'DIN ISO 10642  017'},  'misura': 0.00,  'prezzo': -1.00,  'costo': 0.00,  'lastcost': -1.00,  'peso': 0.00,  'peso_medio': 0.00,  'config': '',  'storico': '[]',  'unita': 'PZ',  'sorgente': '' }, 
                   {  'code': '131399',  'mltm': { 'c':'0', 't': '0'},  'tipo_op': '1',  'img': '../disegni_smeup/NONE.JPG',  'classe': { 'des1':'13', 'des2': 'Lavorati Meccanici'},  'descrizione': { 'id':'PIASTRINO INF BLOCCA TELO ZIP', 'des': 'TENSE'},  'misura': 0.00,  'prezzo': -1.00,  'costo': 0.00,  'lastcost': -1.00,  'peso': 0.00,  'peso_medio': 0.00,  'config': '',  'storico': '[]',  'unita': 'PZ',  'sorgente': '' }, 
                   {  'code': '140600',  'mltm': { 'c':'0', 't': '0'},  'tipo_op': '1',  'img': '../disegni_smeup/NONE.JPG',  'classe': { 'des1':'14', 'des2': 'Elementi di fissaggio'},  'descrizione': { 'id':'AUTOFILETTANTE TSP   3 9x9 5 IN', 'des': ''},  'misura': 0.00,  'prezzo': -1.00,  'costo': 0.00,  'lastcost': -1.00,  'peso': 0.00,  'peso_medio': 0.00,  'config': '',  'storico': '[]',  'unita': 'PZ',  'sorgente': '' }, 
                   {  'code': '146436',  'mltm': { 'c':'0', 't': '0'},  'tipo_op': '1',  'img': '../disegni_smeup/NONE.JPG',  'classe': { 'des1':'14', 'des2': 'Elementi di fissaggio'},  'descrizione': { 'id':'VITE TSPEI M 5x16 INOX', 'des': 'TENSE'},  'misura': 0.00,  'prezzo': -1.00,  'costo': 0.00,  'lastcost': -1.00,  'peso': 0.00,  'peso_medio': 0.00,  'config': '',  'storico': '[]',  'unita': 'PZ',  'sorgente': '' }, 
                   {  'code': '101033',  'mltm': { 'c':'0', 't': '0'},  'tipo_op': '1',  'img': '../disegni_smeup/101033.JPG',  'classe': { 'des1':'10', 'des2': 'Stampati alluminio'},  'descrizione': { 'id':'BLOCCA TELO FRONTALE SX - CON ZIP', 'des': 'TENSE'},  'misura': 0.00,  'prezzo': -1.00,  'costo': 0.00,  'lastcost': -1.00,  'peso': 0.03,  'peso_medio': 0.03,  'config': '',  'storico': '[]',  'unita': 'PZ',  'sorgente': '' }, 
                   {  'code': '101032',  'mltm': { 'c':'0', 't': '0'},  'tipo_op': '1',  'img': '../disegni_smeup/101032.JPG',  'classe': { 'des1':'10', 'des2': 'Stampati alluminio'},  'descrizione': { 'id':'BLOCCA TELO FRONTALE DX - CON ZIP', 'des': 'TENSE'},  'misura': 0.00,  'prezzo': -1.00,  'costo': 0.00,  'lastcost': -1.00,  'peso': 0.03,  'peso_medio': 0.03,  'config': '',  'storico': '[]',  'unita': 'PZ',  'sorgente': '' }, 
                   {  'code': '',  'mltm': { 'c':'0', 't': '0'},  'tipo_op': '1',  'img': '../disegni_smeup/.png',  'classe': { 'des1':'', 'des2': 'UNKNOWN'},  'descrizione': { 'id':'', 'des': ''},  'misura': 0.00,  'prezzo': -1.00,  'costo': 0.00,  'lastcost': -1.00,  'peso': 0.00,  'peso_medio': 0.00,  'config': '',  'storico': '[]',  'unita': '',  'sorgente': '' }, 
                   {  'code': '220045',  'mltm': { 'c':'0', 't': '0'},  'tipo_op': '1',  'img': '../disegni_smeup/220045.JPG',  'classe': { 'des1':'22', 'des2': 'Funi-Cinghie'},  'descrizione': { 'id':'CINGHIA DI TENSIONAMENTO 12X1', 'des': 'MONOASOLA TENSE'},  'misura': 0.00,  'prezzo': -1.00,  'costo': 0.00,  'lastcost': -1.00,  'peso': 0.01,  'peso_medio': 0.01,  'config': '',  'storico': '[]',  'unita': 'PZ',  'sorgente': '' }, 
                   {  'code': 'GR0373B',  'mltm': { 'c':'0', 't': '0'},  'tipo_op': '1',  'img': '../disegni_smeup/NONE.JPG',  'classe': { 'des1':'GR', 'des2': 'VIRTUAL GROUP'},  'descrizione': { 'id':'GRUPPO GAMBA    MONOBLOCCO TENSE', 'des': 'GRUPPO GAMBA    MONOBLOCCO TENSE'},  'misura': 0.00,  'prezzo': -1.00,  'costo': 0.00,  'lastcost': -1.00,  'peso': 0.00,  'peso_medio': 0.00,  'config': '',  'storico': '[]',  'unita': '',  'sorgente': '' }, 
                   {  'code': '010592',  'mltm': { 'c':'0', 't': '0'},  'tipo_op': '1',  'img': '../disegni_smeup/010592.JPG',  'classe': { 'des1':'01', 'des2': 'Estrusi metallici'},  'descrizione': { 'id':'PR GAMBA 110X110', 'des': 'MOVIE'},  'misura': 0.00,  'prezzo': 70.90,  'costo': 14.18,  'lastcost': 0.00,  'peso': 3.51,  'peso_medio': 3.55,  'config': '',  'storico': '[]',  'unita': 'PZ',  'sorgente': '' }, 
                   {  'code': '010618',  'mltm': { 'c':'0', 't': '0'},  'tipo_op': '1',  'img': '../disegni_smeup/010618.JPG',  'classe': { 'des1':'01', 'des2': 'Estrusi metallici'},  'descrizione': { 'id':'PR QUADRO 70x70 4 OGIVE', 'des': 'ZEROGRADI - WGB'},  'misura': 0.00,  'prezzo': 35.80,  'costo': 7.16,  'lastcost': 0.00,  'peso': 1.79,  'peso_medio': 1.79,  'config': '',  'storico': '[]',  'unita': 'PZ',  'sorgente': '' }, 
                   {  'code': 'GR0372B',  'mltm': { 'c':'0', 't': '0'},  'tipo_op': '1',  'img': '../disegni_smeup/NONE.JPG',  'classe': { 'des1':'GR', 'des2': 'VIRTUAL GROUP'},  'descrizione': { 'id':'GRUPPO GAMBA    STANDARD TENSE', 'des': 'GRUPPO GAMBA    STANDARD TENSE'},  'misura': 0.00,  'prezzo': -1.00,  'costo': 0.00,  'lastcost': -1.00,  'peso': 0.00,  'peso_medio': 0.00,  'config': '',  'storico': '[]',  'unita': '',  'sorgente': '' }, 
                   {  'code': '',  'mltm': { 'c':'0', 't': '0'},  'tipo_op': '1',  'img': '../disegni_smeup/.png',  'classe': { 'des1':'', 'des2': 'UNKNOWN'},  'descrizione': { 'id':'', 'des': ''},  'misura': 0.00,  'prezzo': -1.00,  'costo': 0.00,  'lastcost': -1.00,  'peso': 0.00,  'peso_medio': 0.00,  'config': '',  'storico': '[]',  'unita': '',  'sorgente': '' }, 
                   {  'code': 'GR0374B',  'mltm': { 'c':'0', 't': '0'},  'tipo_op': '1',  'img': '../disegni_smeup/NONE.JPG',  'classe': { 'des1':'GR', 'des2': 'VIRTUAL GROUP'},  'descrizione': { 'id':'GRUPPO GAMBA    TELESCOPICA TENSE', 'des': 'GRUPPO GAMBA    TELESCOPICA TENSE'},  'misura': 0.00,  'prezzo': -1.00,  'costo': 0.00,  'lastcost': -1.00,  'peso': 0.00,  'peso_medio': 0.00,  'config': '',  'storico': '[]',  'unita': '',  'sorgente': '' }, 
                   {  'code': '',  'mltm': { 'c':'0', 't': '0'},  'tipo_op': '1',  'img': '../disegni_smeup/.png',  'classe': { 'des1':'', 'des2': 'UNKNOWN'},  'descrizione': { 'id':'', 'des': ''},  'misura': 0.00,  'prezzo': -1.00,  'costo': 0.00,  'lastcost': -1.00,  'peso': 0.00,  'peso_medio': 0.00,  'config': '',  'storico': '[]',  'unita': '',  'sorgente': '' }, 
                   {  'code': '',  'mltm': { 'c':'0', 't': '0'},  'tipo_op': '1',  'img': '../disegni_smeup/.png',  'classe': { 'des1':'', 'des2': 'UNKNOWN'},  'descrizione': { 'id':'', 'des': ''},  'misura': 0.00,  'prezzo': -1.00,  'costo': 0.00,  'lastcost': -1.00,  'peso': 0.00,  'peso_medio': 0.00,  'config': '',  'storico': '[]',  'unita': '',  'sorgente': '' }, 
                   {  'code': '',  'mltm': { 'c':'0', 't': '0'},  'tipo_op': '1',  'img': '../disegni_smeup/.png',  'classe': { 'des1':'', 'des2': 'UNKNOWN'},  'descrizione': { 'id':'', 'des': ''},  'misura': 0.00,  'prezzo': -1.00,  'costo': 0.00,  'lastcost': -1.00,  'peso': 0.00,  'peso_medio': 0.00,  'config': '',  'storico': '[]',  'unita': '',  'sorgente': '' }, 
                   {  'code': '',  'mltm': { 'c':'0', 't': '0'},  'tipo_op': '1',  'img': '../disegni_smeup/.png',  'classe': { 'des1':'', 'des2': 'UNKNOWN'},  'descrizione': { 'id':'', 'des': ''},  'misura': 0.00,  'prezzo': -1.00,  'costo': 0.00,  'lastcost': -1.00,  'peso': 0.00,  'peso_medio': 0.00,  'config': '',  'storico': '[]',  'unita': '',  'sorgente': '' }, 
                   {  'code': '',  'mltm': { 'c':'0', 't': '0'},  'tipo_op': '1',  'img': '../disegni_smeup/.png',  'classe': { 'des1':'', 'des2': 'UNKNOWN'},  'descrizione': { 'id':'', 'des': ''},  'misura': 0.00,  'prezzo': -1.00,  'costo': 0.00,  'lastcost': -1.00,  'peso': 0.00,  'peso_medio': 0.00,  'config': '',  'storico': '[]',  'unita': '',  'sorgente': '' }, 
                   {  'code': '',  'mltm': { 'c':'0', 't': '0'},  'tipo_op': '1',  'img': '../disegni_smeup/.png',  'classe': { 'des1':'', 'des2': 'UNKNOWN'},  'descrizione': { 'id':'', 'des': ''},  'misura': 0.00,  'prezzo': -1.00,  'costo': 0.00,  'lastcost': -1.00,  'peso': 0.00,  'peso_medio': 0.00,  'config': '',  'storico': '[]',  'unita': '',  'sorgente': '' }, 
                   {  'code': '',  'mltm': { 'c':'0', 't': '0'},  'tipo_op': '1',  'img': '../disegni_smeup/.png',  'classe': { 'des1':'', 'des2': 'UNKNOWN'},  'descrizione': { 'id':'', 'des': ''},  'misura': 0.00,  'prezzo': -1.00,  'costo': 0.00,  'lastcost': -1.00,  'peso': 0.00,  'peso_medio': 0.00,  'config': '',  'storico': '[]',  'unita': '',  'sorgente': '' }, 
                   {  'code': '',  'mltm': { 'c':'0', 't': '0'},  'tipo_op': '1',  'img': '../disegni_smeup/.png',  'classe': { 'des1':'', 'des2': 'UNKNOWN'},  'descrizione': { 'id':'', 'des': ''},  'misura': 0.00,  'prezzo': -1.00,  'costo': 0.00,  'lastcost': -1.00,  'peso': 0.00,  'peso_medio': 0.00,  'config': '',  'storico': '[]',  'unita': '',  'sorgente': '' }, 
                   {  'code': '',  'mltm': { 'c':'0', 't': '0'},  'tipo_op': '1',  'img': '../disegni_smeup/.png',  'classe': { 'des1':'', 'des2': 'UNKNOWN'},  'descrizione': { 'id':'', 'des': ''},  'misura': 0.00,  'prezzo': -1.00,  'costo': 0.00,  'lastcost': -1.00,  'peso': 0.00,  'peso_medio': 0.00,  'config': '',  'storico': '[]',  'unita': '',  'sorgente': '' }, 
                   {  'code': '',  'mltm': { 'c':'0', 't': '0'},  'tipo_op': '1',  'img': '../disegni_smeup/.png',  'classe': { 'des1':'', 'des2': 'UNKNOWN'},  'descrizione': { 'id':'', 'des': ''},  'misura': 0.00,  'prezzo': -1.00,  'costo': 0.00,  'lastcost': -1.00,  'peso': 0.00,  'peso_medio': 0.00,  'config': '',  'storico': '[]',  'unita': '',  'sorgente': '' }, 
                   {  'code': '',  'mltm': { 'c':'0', 't': '0'},  'tipo_op': '1',  'img': '../disegni_smeup/.png',  'classe': { 'des1':'', 'des2': 'UNKNOWN'},  'descrizione': { 'id':'', 'des': ''},  'misura': 0.00,  'prezzo': -1.00,  'costo': 0.00,  'lastcost': -1.00,  'peso': 0.00,  'peso_medio': 0.00,  'config': '',  'storico': '[]',  'unita': '',  'sorgente': '' }, 
                   {  'code': '',  'mltm': { 'c':'0', 't': '0'},  'tipo_op': '1',  'img': '../disegni_smeup/.png',  'classe': { 'des1':'', 'des2': 'UNKNOWN'},  'descrizione': { 'id':'', 'des': ''},  'misura': 0.00,  'prezzo': -1.00,  'costo': 0.00,  'lastcost': -1.00,  'peso': 0.00,  'peso_medio': 0.00,  'config': '',  'storico': '[]',  'unita': '',  'sorgente': '' }, 
                   {  'code': '',  'mltm': { 'c':'0', 't': '0'},  'tipo_op': '1',  'img': '../disegni_smeup/.png',  'classe': { 'des1':'', 'des2': 'UNKNOWN'},  'descrizione': { 'id':'', 'des': ''},  'misura': 0.00,  'prezzo': -1.00,  'costo': 0.00,  'lastcost': -1.00,  'peso': 0.00,  'peso_medio': 0.00,  'config': '',  'storico': '[]',  'unita': '',  'sorgente': '' }, 
                   {  'code': '',  'mltm': { 'c':'0', 't': '0'},  'tipo_op': '1',  'img': '../disegni_smeup/.png',  'classe': { 'des1':'', 'des2': 'UNKNOWN'},  'descrizione': { 'id':'', 'des': ''},  'misura': 0.00,  'prezzo': -1.00,  'costo': 0.00,  'lastcost': -1.00,  'peso': 0.00,  'peso_medio': 0.00,  'config': '',  'storico': '[]',  'unita': '',  'sorgente': '' }, 
                   {  'code': '',  'mltm': { 'c':'0', 't': '0'},  'tipo_op': '1',  'img': '../disegni_smeup/.png',  'classe': { 'des1':'', 'des2': 'UNKNOWN'},  'descrizione': { 'id':'', 'des': ''},  'misura': 0.00,  'prezzo': -1.00,  'costo': 0.00,  'lastcost': -1.00,  'peso': 0.00,  'peso_medio': 0.00,  'config': '',  'storico': '[]',  'unita': '',  'sorgente': '' }, 
                   {  'code': '',  'mltm': { 'c':'0', 't': '0'},  'tipo_op': '1',  'img': '../disegni_smeup/.png',  'classe': { 'des1':'', 'des2': 'UNKNOWN'},  'descrizione': { 'id':'', 'des': ''},  'misura': 0.00,  'prezzo': -1.00,  'costo': 0.00,  'lastcost': -1.00,  'peso': 0.00,  'peso_medio': 0.00,  'config': '',  'storico': '[]',  'unita': '',  'sorgente': '' }, 
                   {  'code': '',  'mltm': { 'c':'0', 't': '0'},  'tipo_op': '1',  'img': '../disegni_smeup/.png',  'classe': { 'des1':'', 'des2': 'UNKNOWN'},  'descrizione': { 'id':'', 'des': ''},  'misura': 0.00,  'prezzo': -1.00,  'costo': 0.00,  'lastcost': -1.00,  'peso': 0.00,  'peso_medio': 0.00,  'config': '',  'storico': '[]',  'unita': '',  'sorgente': '' }, 
                   {  'code': '',  'mltm': { 'c':'0', 't': '0'},  'tipo_op': '1',  'img': '../disegni_smeup/.png',  'classe': { 'des1':'', 'des2': 'UNKNOWN'},  'descrizione': { 'id':'', 'des': ''},  'misura': 0.00,  'prezzo': -1.00,  'costo': 0.00,  'lastcost': -1.00,  'peso': 0.00,  'peso_medio': 0.00,  'config': '',  'storico': '[]',  'unita': '',  'sorgente': '' }, 
                   {  'code': '',  'mltm': { 'c':'0', 't': '0'},  'tipo_op': '1',  'img': '../disegni_smeup/.png',  'classe': { 'des1':'', 'des2': 'UNKNOWN'},  'descrizione': { 'id':'', 'des': ''},  'misura': 0.00,  'prezzo': -1.00,  'costo': 0.00,  'lastcost': -1.00,  'peso': 0.00,  'peso_medio': 0.00,  'config': '',  'storico': '[]',  'unita': '',  'sorgente': '' }, 
                   {  'code': '',  'mltm': { 'c':'0', 't': '0'},  'tipo_op': '1',  'img': '../disegni_smeup/.png',  'classe': { 'des1':'', 'des2': 'UNKNOWN'},  'descrizione': { 'id':'', 'des': ''},  'misura': 0.00,  'prezzo': -1.00,  'costo': 0.00,  'lastcost': -1.00,  'peso': 0.00,  'peso_medio': 0.00,  'config': '',  'storico': '[]',  'unita': '',  'sorgente': '' }, 
                   {  'code': '',  'mltm': { 'c':'0', 't': '0'},  'tipo_op': '1',  'img': '../disegni_smeup/.png',  'classe': { 'des1':'', 'des2': 'UNKNOWN'},  'descrizione': { 'id':'', 'des': ''},  'misura': 0.00,  'prezzo': -1.00,  'costo': 0.00,  'lastcost': -1.00,  'peso': 0.00,  'peso_medio': 0.00,  'config': '',  'storico': '[]',  'unita': '',  'sorgente': '' }, 
                   {  'code': '',  'mltm': { 'c':'0', 't': '0'},  'tipo_op': '1',  'img': '../disegni_smeup/.png',  'classe': { 'des1':'', 'des2': 'UNKNOWN'},  'descrizione': { 'id':'', 'des': ''},  'misura': 0.00,  'prezzo': -1.00,  'costo': 0.00,  'lastcost': -1.00,  'peso': 0.00,  'peso_medio': 0.00,  'config': '',  'storico': '[]',  'unita': '',  'sorgente': '' }, 
                   {  'code': '272351',  'mltm': { 'c':'0', 't': '0'},  'tipo_op': '1',  'img': '../disegni_smeup/272351.JPG',  'classe': { 'des1':'27', 'des2': 'Kit'},  'descrizione': { 'id':'KIT COPPIA SNODO GAMBA SINGOLA', 'des': 'TENSE'},  'misura': 0.00,  'prezzo': -1.00,  'costo': 0.00,  'lastcost': -1.00,  'peso': 0.42,  'peso_medio': 0.42,  'config': '',  'storico': '[]',  'unita': 'PZ',  'sorgente': '' }, 
                   {  'code': '272360',  'mltm': { 'c':'0', 't': '0'},  'tipo_op': '1',  'img': '../disegni_smeup/272360.JPG',  'classe': { 'des1':'27', 'des2': 'Kit'},  'descrizione': { 'id':'KIT COPPIA PIASTRINE GAMBA', 'des': 'TENSE'},  'misura': 0.00,  'prezzo': -1.00,  'costo': 0.00,  'lastcost': -1.00,  'peso': 0.13,  'peso_medio': 0.13,  'config': '',  'storico': '[]',  'unita': 'PZ',  'sorgente': '' }, 
                   {  'code': '272352',  'mltm': { 'c':'0', 't': '0'},  'tipo_op': '1',  'img': '../disegni_smeup/272352.JPG',  'classe': { 'des1':'27', 'des2': 'Kit'},  'descrizione': { 'id':'KIT SNODO GAMBA ACCOPPIATA', 'des': 'TENSE'},  'misura': 0.00,  'prezzo': -1.00,  'costo': 0.00,  'lastcost': -1.00,  'peso': 0.39,  'peso_medio': 0.39,  'config': '',  'storico': '[]',  'unita': 'PZ',  'sorgente': '' }, 
                   {  'code': '',  'mltm': { 'c':'0', 't': '0'},  'tipo_op': '1',  'img': '../disegni_smeup/.png',  'classe': { 'des1':'', 'des2': 'UNKNOWN'},  'descrizione': { 'id':'', 'des': ''},  'misura': 0.00,  'prezzo': -1.00,  'costo': 0.00,  'lastcost': -1.00,  'peso': 0.00,  'peso_medio': 0.00,  'config': '',  'storico': '[]',  'unita': '',  'sorgente': '' }, 
                   {  'code': '',  'mltm': { 'c':'0', 't': '0'},  'tipo_op': '1',  'img': '../disegni_smeup/.png',  'classe': { 'des1':'', 'des2': 'UNKNOWN'},  'descrizione': { 'id':'', 'des': ''},  'misura': 0.00,  'prezzo': -1.00,  'costo': 0.00,  'lastcost': -1.00,  'peso': 0.00,  'peso_medio': 0.00,  'config': '',  'storico': '[]',  'unita': '',  'sorgente': '' }, 
                   {  'code': '272353',  'mltm': { 'c':'0', 't': '0'},  'tipo_op': '1',  'img': '../disegni_smeup/272353.JPG',  'classe': { 'des1':'27', 'des2': 'Kit'},  'descrizione': { 'id':'KIT COPPIA SUPPORTO FRANGITRATTA', 'des': 'TENSE'},  'misura': 0.00,  'prezzo': -1.00,  'costo': 0.00,  'lastcost': -1.00,  'peso': 0.80,  'peso_medio': 0.80,  'config': '',  'storico': '[]',  'unita': 'PZ',  'sorgente': '' }, 
                   {  'code': '272354',  'mltm': { 'c':'0', 't': '0'},  'tipo_op': '1',  'img': '../disegni_smeup/272354.JPG',  'classe': { 'des1':'27', 'des2': 'Kit'},  'descrizione': { 'id':'KIT COPPIA CARTER FRANGITRATTA', 'des': 'TENSE'},  'misura': 0.00,  'prezzo': -1.00,  'costo': 0.00,  'lastcost': -1.00,  'peso': 0.24,  'peso_medio': 0.24,  'config': '',  'storico': '[]',  'unita': 'PZ',  'sorgente': '' }, 
                   {  'code': '111465',  'mltm': { 'c':'0', 't': '0'},  'tipo_op': '1',  'img': '../disegni_smeup/111465.JPG',  'classe': { 'des1':'11', 'des2': 'Stampati plastica'},  'descrizione': { 'id':'PROTEGGI TELO FRANGITRATTA', 'des': 'TENSE'},  'misura': 0.00,  'prezzo': -1.00,  'costo': 0.00,  'lastcost': -1.00,  'peso': 0.02,  'peso_medio': 0.02,  'config': '',  'storico': '[]',  'unita': 'PZ',  'sorgente': '' }, 
                   {  'code': '',  'mltm': { 'c':'0', 't': '0'},  'tipo_op': '1',  'img': '../disegni_smeup/.png',  'classe': { 'des1':'', 'des2': 'UNKNOWN'},  'descrizione': { 'id':'', 'des': ''},  'misura': 0.00,  'prezzo': -1.00,  'costo': 0.00,  'lastcost': -1.00,  'peso': 0.00,  'peso_medio': 0.00,  'config': '',  'storico': '[]',  'unita': '',  'sorgente': '' }, 
                   {  'code': '',  'mltm': { 'c':'0', 't': '0'},  'tipo_op': '1',  'img': '../disegni_smeup/.png',  'classe': { 'des1':'', 'des2': 'UNKNOWN'},  'descrizione': { 'id':'', 'des': ''},  'misura': 0.00,  'prezzo': -1.00,  'costo': 0.00,  'lastcost': -1.00,  'peso': 0.00,  'peso_medio': 0.00,  'config': '',  'storico': '[]',  'unita': '',  'sorgente': '' }, 
                   {  'code': '',  'mltm': { 'c':'0', 't': '0'},  'tipo_op': '1',  'img': '../disegni_smeup/.png',  'classe': { 'des1':'', 'des2': 'UNKNOWN'},  'descrizione': { 'id':'', 'des': ''},  'misura': 0.00,  'prezzo': -1.00,  'costo': 0.00,  'lastcost': -1.00,  'peso': 0.00,  'peso_medio': 0.00,  'config': '',  'storico': '[]',  'unita': '',  'sorgente': '' }, 
                   {  'code': '',  'mltm': { 'c':'0', 't': '0'},  'tipo_op': '1',  'img': '../disegni_smeup/.png',  'classe': { 'des1':'', 'des2': 'UNKNOWN'},  'descrizione': { 'id':'', 'des': ''},  'misura': 0.00,  'prezzo': -1.00,  'costo': 0.00,  'lastcost': -1.00,  'peso': 0.00,  'peso_medio': 0.00,  'config': '',  'storico': '[]',  'unita': '',  'sorgente': '' }, 
                   {  'code': '146144',  'mltm': { 'c':'0', 't': '0'},  'tipo_op': '1',  'img': '../disegni_smeup/146144.JPG',  'classe': { 'des1':'14', 'des2': 'Elementi di fissaggio'},  'descrizione': { 'id':'AUTOFILETTANTE TSP TORX 4 8x32 INOX', 'des': ''},  'misura': 0.00,  'prezzo': -1.00,  'costo': 0.00,  'lastcost': -1.00,  'peso': 0.00,  'peso_medio': 0.00,  'config': '',  'storico': '[]',  'unita': 'PZ',  'sorgente': '' }, 
                   {  'code': '146178',  'mltm': { 'c':'0', 't': '0'},  'tipo_op': '1',  'img': '../disegni_smeup/NONE.JPG',  'classe': { 'des1':'14', 'des2': 'Elementi di fissaggio'},  'descrizione': { 'id':'AUTOFILETTANTE TC TORX 4 8x32 INOX', 'des': ''},  'misura': 0.00,  'prezzo': -1.00,  'costo': 0.00,  'lastcost': -1.00,  'peso': 0.00,  'peso_medio': 0.00,  'config': '',  'storico': '[]',  'unita': 'PZ',  'sorgente': '' }, 
                   {  'code': '',  'mltm': { 'c':'0', 't': '0'},  'tipo_op': '1',  'img': '../disegni_smeup/.png',  'classe': { 'des1':'', 'des2': 'UNKNOWN'},  'descrizione': { 'id':'', 'des': ''},  'misura': 0.00,  'prezzo': -1.00,  'costo': 0.00,  'lastcost': -1.00,  'peso': 0.00,  'peso_medio': 0.00,  'config': '',  'storico': '[]',  'unita': '',  'sorgente': '' }, 
                   {  'code': '',  'mltm': { 'c':'0', 't': '0'},  'tipo_op': '1',  'img': '../disegni_smeup/.png',  'classe': { 'des1':'', 'des2': 'UNKNOWN'},  'descrizione': { 'id':'', 'des': ''},  'misura': 0.00,  'prezzo': -1.00,  'costo': 0.00,  'lastcost': -1.00,  'peso': 0.00,  'peso_medio': 0.00,  'config': '',  'storico': '[]',  'unita': '',  'sorgente': '' }, 
                   {  'code': '140606',  'mltm': { 'c':'0', 't': '0'},  'tipo_op': '1',  'img': '../disegni_smeup/NONE.JPG',  'classe': { 'des1':'14', 'des2': 'Elementi di fissaggio'},  'descrizione': { 'id':'ROSETTA D 5 3 10x1 INOX DIN125A', 'des': 'UNI6592'},  'misura': 0.00,  'prezzo': -1.00,  'costo': 0.00,  'lastcost': -1.00,  'peso': 0.00,  'peso_medio': 0.00,  'config': '',  'storico': '[]',  'unita': 'PZ',  'sorgente': '' }, 
                   {  'code': '',  'mltm': { 'c':'0', 't': '0'},  'tipo_op': '1',  'img': '../disegni_smeup/.png',  'classe': { 'des1':'', 'des2': 'UNKNOWN'},  'descrizione': { 'id':'', 'des': ''},  'misura': 0.00,  'prezzo': -1.00,  'costo': 0.00,  'lastcost': -1.00,  'peso': 0.00,  'peso_medio': 0.00,  'config': '',  'storico': '[]',  'unita': '',  'sorgente': '' }, 
                   {  'code': '',  'mltm': { 'c':'0', 't': '0'},  'tipo_op': '1',  'img': '../disegni_smeup/.png',  'classe': { 'des1':'', 'des2': 'UNKNOWN'},  'descrizione': { 'id':'', 'des': ''},  'misura': 0.00,  'prezzo': -1.00,  'costo': 0.00,  'lastcost': -1.00,  'peso': 0.00,  'peso_medio': 0.00,  'config': '',  'storico': '[]',  'unita': '',  'sorgente': '' }, 
                   {  'code': '',  'mltm': { 'c':'0', 't': '0'},  'tipo_op': '1',  'img': '../disegni_smeup/.png',  'classe': { 'des1':'', 'des2': 'UNKNOWN'},  'descrizione': { 'id':'', 'des': ''},  'misura': 0.00,  'prezzo': -1.00,  'costo': 0.00,  'lastcost': -1.00,  'peso': 0.00,  'peso_medio': 0.00,  'config': '',  'storico': '[]',  'unita': '',  'sorgente': '' }, 
                   {  'code': '',  'mltm': { 'c':'0', 't': '0'},  'tipo_op': '1',  'img': '../disegni_smeup/.png',  'classe': { 'des1':'', 'des2': 'UNKNOWN'},  'descrizione': { 'id':'', 'des': ''},  'misura': 0.00,  'prezzo': -1.00,  'costo': 0.00,  'lastcost': -1.00,  'peso': 0.00,  'peso_medio': 0.00,  'config': '',  'storico': '[]',  'unita': '',  'sorgente': '' }, 
                   {  'code': '',  'mltm': { 'c':'0', 't': '0'},  'tipo_op': '1',  'img': '../disegni_smeup/.png',  'classe': { 'des1':'', 'des2': 'UNKNOWN'},  'descrizione': { 'id':'', 'des': ''},  'misura': 0.00,  'prezzo': -1.00,  'costo': 0.00,  'lastcost': -1.00,  'peso': 0.00,  'peso_medio': 0.00,  'config': '',  'storico': '[]',  'unita': '',  'sorgente': '' }, 
                   {  'code': '',  'mltm': { 'c':'0', 't': '0'},  'tipo_op': '1',  'img': '../disegni_smeup/.png',  'classe': { 'des1':'', 'des2': 'UNKNOWN'},  'descrizione': { 'id':'', 'des': ''},  'misura': 0.00,  'prezzo': -1.00,  'costo': 0.00,  'lastcost': -1.00,  'peso': 0.00,  'peso_medio': 0.00,  'config': '',  'storico': '[]',  'unita': '',  'sorgente': '' }, 
                   {  'code': '131384',  'mltm': { 'c':'0', 't': '0'},  'tipo_op': '1',  'img': '../disegni_smeup/131384.JPG',  'classe': { 'des1':'13', 'des2': 'Lavorati Meccanici'},  'descrizione': { 'id':'PIASTRA ANCORAGGIO GUIDA ACC UNIONE', 'des': 'TENSE'},  'misura': 0.00,  'prezzo': -1.00,  'costo': 0.00,  'lastcost': -1.00,  'peso': 0.03,  'peso_medio': 0.03,  'config': '',  'storico': '[]',  'unita': 'PZ',  'sorgente': '' }, 
                   {  'code': '',  'mltm': { 'c':'0', 't': '0'},  'tipo_op': '1',  'img': '../disegni_smeup/.png',  'classe': { 'des1':'', 'des2': 'UNKNOWN'},  'descrizione': { 'id':'', 'des': ''},  'misura': 0.00,  'prezzo': -1.00,  'costo': 0.00,  'lastcost': -1.00,  'peso': 0.00,  'peso_medio': 0.00,  'config': '',  'storico': '[]',  'unita': '',  'sorgente': '' }, 
                   {  'code': '',  'mltm': { 'c':'0', 't': '0'},  'tipo_op': '1',  'img': '../disegni_smeup/.png',  'classe': { 'des1':'', 'des2': 'UNKNOWN'},  'descrizione': { 'id':'', 'des': ''},  'misura': 0.00,  'prezzo': -1.00,  'costo': 0.00,  'lastcost': -1.00,  'peso': 0.00,  'peso_medio': 0.00,  'config': '',  'storico': '[]',  'unita': '',  'sorgente': '' }, 
                   {  'code': '',  'mltm': { 'c':'0', 't': '0'},  'tipo_op': '1',  'img': '../disegni_smeup/.png',  'classe': { 'des1':'', 'des2': 'UNKNOWN'},  'descrizione': { 'id':'', 'des': ''},  'misura': 0.00,  'prezzo': -1.00,  'costo': 0.00,  'lastcost': -1.00,  'peso': 0.00,  'peso_medio': 0.00,  'config': '',  'storico': '[]',  'unita': '',  'sorgente': '' }, 
]; 
 const jsonStrings   = FISHER_COD.map(item => JSON.stringify(item));
                    const uniqueStrings = new Set(jsonStrings);
                    const unique        = Array.from(uniqueStrings).map(str => JSON.parse(str));
 return this.cloneMyObj(unique);
};


    /////////////////////////////////////////////////////////////////////////////////////////////////
    /////////////////////////////////////////////////////////////////////////////////////////////////
    // funzioni importate nella classe da codice esterno
    //

    

    
    //
    // fine funzioni importate
    /////////////////////////////////////////////////////////////////////////////////////////////////
    /////////////////////////////////////////////////////////////////////////////////////////////////
    

    trasforma_LBTtoBOM()
    {
      let BOM = [];
      let lista = this.LISTA_BOM_TOTALE.filter((el)=>{return el.data.pezzi_totali>0 && el.data.code.classe.des1!=='GR';});
      for(let i=0;i<lista.length;i++)
      {
        let out = {};
        out.index      = BOM.length;
        out.lunghezza  = lista[i].data.values.taglio;
        out.larghezza  = lista[i].data.values.taglio2;
        out.counter    = lista[i].data.values.pezzi;
        out.name       = lista[i].data.name;
        out.smeup      = lista[i].data.rifcode;
        out.ref        = lista[i].data.extra.inherit.ref;
        out.lav        = lista[i].data.extra.inherit.lav;  
        out.extra      = JSON.parse(JSON.stringify(lista[i].data.extra));  
        BOM.push(out);
      }
      return JSON.parse(JSON.stringify(BOM));
    }



ElaboraBOMperSMEUP() {
    // 1. Determine codes for aggregation using filter and map for clarity/conciseness
    let codesToAggregate = this.FISHER_COD
        .filter(item => item.unita === 'ML')
        .map(item => item.code);

    // If there are no codes to aggregate, return early
    if (codesToAggregate.length === 0) {
        return;
    }

   // console.log(codesToAggregate);

  

  // Iterate over each code that needs aggregation
  for (const code of codesToAggregate) {
    // 2. Filter the elements in the BOM that match the current code.
    const matchingElements = this.BOM.filter(el => el.smeup === code);

    if (matchingElements.length > 0) {
      // 3. Calculate the total aggregated value for the code.
      // Calculation: Sum of (counter * lunghezza / 100)
      const totalAggregatedValue = matchingElements.reduce((accumulator, item) => {
        // Use unary plus (+) to quickly convert string numbers to actual numbers if needed,
        // otherwise parseFloat is acceptable as used in the original.
        const length = parseFloat(item.lunghezza) || 0;
        const counter = parseFloat(item.counter) || 0;
        return accumulator + (counter * length / 100);
      }, 0);

      // 4. Create the new aggregated BOM item.
      // Use Math.ceil(value * 100) / 100 to round up to the nearest two decimal places.
      const roundedCounter = Math.ceil(totalAggregatedValue * 100) / 100;
      
      // Clone the structure of the first matching element
      let aggregatedItem = this.cloneMyObj(matchingElements[0]); 
      
      aggregatedItem.ref = 'ALL';
      aggregatedItem.lunghezza = 0; // Resetting length as it's now aggregated into the counter
      aggregatedItem.counter = roundedCounter;

      // 5. Update the main BOM array.
      // a) Filter out all original matching elements.
      const filteredBOM = this.BOM.filter(el => el.smeup !== code);
      
      // b) Add the new aggregated item.
      this.BOM = this.cloneMyObj(filteredBOM); // Assuming cloneMyObj is necessary for deep copy
      this.BOM.push(aggregatedItem);
    }
  }


 }


     MoltiplicaValues(infoELx, values0)
    {
      let infoEL  = this.cloneMyObj( infoELx); // faccio una copia
      let values  = this.cloneMyObj( values0);

      let pezzi    = 0;

      let calcoli  = this.estraiPezziTaglioAltro(infoEL.funzione.codice);

      pezzi    = (parseFloat(calcoli.pezzi)==0)?1:parseFloat(calcoli.pezzi);


      Object.keys(values).forEach(e => values[e] *= pezzi);

      let values1  = this.cloneMyObj( values);

      return values1;
    }



     CreaListaTotale()
    {
        this.LISTA_BOM_TOTALE = [];

        let livello_massimo = 0;
        // passata in avanti per costruire tutta la BOM
        for(let i=0;i<this.FISHER_EL.length; i++)
        {
          let copy = this.cloneMyObj( this.FISHER_EL[i]);      // contiene una copia dell'elemento di distinta
          if(parseFloat(this.FISHER_EL[i].livello)>livello_massimo) livello_massimo = parseFloat(this.FISHER_EL[i].livello);
          this.ScansionSuperficiale(copy);
        }

        //console.log("profonditÃ  alberatura: "+livello_massimo);

        // passata all'indietro per aggiornare gruppi e kit
        if(livello_massimo>0) // ha senso solo se ci sono gruppi o kit
        {
          let num_passaggi = parseFloat(livello_massimo-1);  // -1 perchÃ¨ l'ultimo livello non ha figli
          //console.log('Livello massimo: '+livello_massimo);

          for(let i=0;i<=num_passaggi;i++)
          {
            let running_level = parseFloat(num_passaggi-i);
            //console.log('Livello: '+running_level);
            let filtred_liv   = this.LISTA_BOM_TOTALE.filter(el=> {return (parseFloat(el.data.livello)==running_level);});
            //console.log('filtred_liv: '+filtred_liv.length);

            if(filtred_liv.length>0)
            {
              for(let w=0;w<filtred_liv.length;w++)
              {
                let esaminato = filtred_liv[w];
                //console.log(esaminato.data.livello+'  '+esaminato.data.rifcode+' = '+running_level+'->'+esaminato.data.key);
                //console.log(JSON.stringify(esaminato.data.values));



                        // cerco tutti i figli di questo codice
                        let son        = this.LISTA_BOM_TOTALE.filter(el=> {
                          return (el.data.parent_key==esaminato.data.key);
                        });
                        //console.log('..questo codice ha: '+son.length+' figli.')

                        let values =  this.cloneMyObj( esaminato.data.values.calcolato);
                        //console.log(esaminato.data);



                        for(let j=0;j<son.length;j++)
                        {
                          if(son[j].data.tipo_kit=="6"||son[j].data.tipo_kit=="4")
                          //if(son[j].data.tipo_kit=="6")
                          {
                            values.costo                    += 1*son[j].data.values.calcolato.costo;
                            values.costo_old                += 1*son[j].data.values.calcolato.costo_old;
                            values.prezzo                   += 1*son[j].data.values.calcolato.prezzo;
                            values.peso                     += 1*son[j].data.values.calcolato.peso;
                            values.peso_medio               += 1*son[j].data.values.calcolato.peso_medio;
                            values.peso_solo_alluminio      += 1*son[j].data.values.calcolato.peso_solo_alluminio;
                            values.peso_senza_alluminio     += 1*son[j].data.values.calcolato.peso_senza_alluminio;
                            values.costo_senza_allumimio    += 1*son[j].data.values.calcolato.costo_senza_allumimio;
                          }
                          else
                          {
                            values.costo                    += 1*son[j].data.values.generale.costo;
                            values.costo_old                += 1*son[j].data.values.generale.costo_old;
                            values.prezzo                   += 1*son[j].data.values.generale.prezzo;
                            values.peso                     += 1*son[j].data.values.generale.peso;
                            values.peso_medio               += 1*son[j].data.values.generale.peso_medio;
                            values.peso_solo_alluminio      += 1*son[j].data.values.generale.peso_solo_alluminio;
                            values.peso_senza_alluminio     += 1*son[j].data.values.generale.peso_senza_alluminio;
                            values.costo_senza_allumimio    += 1*son[j].data.values.generale.costo_senza_allumimio;
                          }

                        }



                        // moltiplicazione per numero di pezzi usati
                        let values0 = this.MoltiplicaValues(esaminato.data, values);

                        for(let j=0;j<this.LISTA_BOM_TOTALE.length;j++)
                        {
                          if(this.LISTA_BOM_TOTALE[j].data.key==esaminato.data.key)
                          {
                            this.LISTA_BOM_TOTALE[j].data.values.calcolato =   this.cloneMyObj( values0);
                            this.LISTA_BOM_TOTALE[j].data.values.calcolato.pezzi =   this.LISTA_BOM_TOTALE[j].data.values.generale.pezzi;
                            //console.log(JSON.stringify(esaminato.data.values));
                          }
                        }



              }
            }
          }
        }




        // ri-passata in avanti per aggiornare il numero di pezzi totali e il costo totale
        for(let i=0;i<this.LISTA_BOM_TOTALE.length; i++)
        {
          if(this.LISTA_BOM_TOTALE[i].data.livello=='0')
          {
            this.LISTA_BOM_TOTALE[i].data.pezzi_totali = this.LISTA_BOM_TOTALE[i].data.values.generale.pezzi;
            let costo = (this.LISTA_BOM_TOTALE[i].data.values.generale.costo>=this.LISTA_BOM_TOTALE[i].data.values.calcolato.costo)?this.LISTA_BOM_TOTALE[i].data.values.generale.costo:this.LISTA_BOM_TOTALE[i].data.values.calcolato.costo;
            this.LISTA_BOM_TOTALE[i].data.costo_totale = costo; //*this.LISTA_BOM_TOTALE[i].data.pezzi_totali;
          }
        }

        for(let i=0;i<this.LISTA_BOM_TOTALE.length; i++)
        {
          if(this.LISTA_BOM_TOTALE[i].data.livello=='1')
          {
            let parent= this.LISTA_BOM_TOTALE.filter(el=> {return el.data.key==(this.LISTA_BOM_TOTALE[i].data.parent_key);});
            if(parent.length>0)
               this.LISTA_BOM_TOTALE[i].data.pezzi_totali = parseFloat(this.LISTA_BOM_TOTALE[i].data.values.generale.pezzi*parent[0].data.pezzi_totali);



            let costo = (this.LISTA_BOM_TOTALE[i].data.values.generale.costo>=this.LISTA_BOM_TOTALE[i].data.values.calcolato.costo)?this.LISTA_BOM_TOTALE[i].data.values.generale.costo:this.LISTA_BOM_TOTALE[i].data.values.calcolato.costo;
            this.LISTA_BOM_TOTALE[i].data.costo_totale = costo;//*this.LISTA_BOM_TOTALE[i].data.pezzi_totali;

          }
        }

        for(let i=0;i<this.LISTA_BOM_TOTALE.length; i++)
        {
          if(this.LISTA_BOM_TOTALE[i].data.livello=='2')
          {
            let parent= this.LISTA_BOM_TOTALE.filter(el=> {return el.data.key==(this.LISTA_BOM_TOTALE[i].data.parent_key);});
            if(parent.length>0)
            this.LISTA_BOM_TOTALE[i].data.pezzi_totali = parseFloat(this.LISTA_BOM_TOTALE[i].data.values.generale.pezzi*parent[0].data.pezzi_totali);

            let costo = (this.LISTA_BOM_TOTALE[i].data.values.generale.costo>=this.LISTA_BOM_TOTALE[i].data.values.calcolato.costo)?this.LISTA_BOM_TOTALE[i].data.values.generale.costo:this.LISTA_BOM_TOTALE[i].data.values.calcolato.costo;
            this.LISTA_BOM_TOTALE[i].data.costo_totale = costo;//*this.LISTA_BOM_TOTALE[i].data.pezzi_totali;
          }
        }

        for(let i=0;i<this.LISTA_BOM_TOTALE.length; i++)
        {
          if(this.LISTA_BOM_TOTALE[i].data.livello=='3')
          {
            let parent= this.LISTA_BOM_TOTALE.filter(el=> {return el.data.key==(this.LISTA_BOM_TOTALE[i].data.parent_key);});
            if(parent.length>0)
            this.LISTA_BOM_TOTALE[i].data.pezzi_totali = parseFloat(this.LISTA_BOM_TOTALE[i].data.values.generale.pezzi*parent[0].data.pezzi_totali);

            let costo = (this.LISTA_BOM_TOTALE[i].data.values.generale.costo>=this.LISTA_BOM_TOTALE[i].data.values.calcolato.costo)?this.LISTA_BOM_TOTALE[i].data.values.generale.costo:this.LISTA_BOM_TOTALE[i].data.values.calcolato.costo;
            this.LISTA_BOM_TOTALE[i].data.costo_totale = costo;//*this.LISTA_BOM_TOTALE[i].data.pezzi_totali;
          }
        }


        this.LISTA_BOM_TOTALE = this.LISTA_BOM_TOTALE.filter((el)=>{return el.data.pezzi_totali>0;});
    }

     InizializzaVARValuesSingle()
    {
      let values  = {};

      values.costo                  = 0;
      values.costo_old              = 0;
      values.costo_unit             = 0;

      values.prezzo                 = 0;
      values.peso                   = 0;
      values.peso_medio             = 0;

      values.peso_solo_alluminio    = 0;
      values.peso_senza_alluminio   = 0;
      values.costo_senza_allumimio  = 0;

      values.pezzi                  = 0;
      values.taglio                 = 0;
      values.taglio2                 = 0;

      return values;
    }

     InizializzaVARValues()
    {
      let values  = {generale: this.InizializzaVARValuesSingle(), unitario: this.InizializzaVARValuesSingle(), calcolato:this.InizializzaVARValuesSingle()};
      return values;
    }



     InserisciValoriELEMENTO(infoELx, infoCODx, values0)
    {
      let infoEL  = this.cloneMyObj( infoELx); // faccio una copia
      let infoCOD = this.cloneMyObj( infoCODx); // faccio una copia
      let values  = this.cloneMyObj( values0); // faccio una copia

      let pezzi       = 0;
      let taglio      = 1;
      let taglio2     = 0;
      let vettore     = [];
      let nota        = '';
      let extra_info  = {};
      let extra       = {};
      extra.inherit   = {};


      let calcoli  = this.estraiPezziTaglioAltro(infoEL.funzione.codice);

      pezzi       = parseFloat(calcoli.pezzi);
      taglio      = parseFloat(calcoli.taglio);
      taglio2      = parseFloat(calcoli.taglio2);
      extra       = JSON.parse(JSON.stringify(calcoli.extra));


      vettore     = calcoli.vettore;
      nota        = calcoli.nota;
      extra_info  = calcoli.extra_info;

      if(parseFloat(infoCOD.mltm.t)>0) // Ã¨ un pezzo a misura
      {
        if(infoCOD.misura!==taglio)
        {
         pezzi  = 0;
         taglio = 0;
        }
        else
        {
         taglio = 100;
         pezzi  = parseFloat(calcoli.pezzi);
        }
      }

      values.pezzi  = pezzi;
      values.taglio = taglio;
      values.extra  = JSON.parse(JSON.stringify(extra));

      values.generale.pezzi   = pezzi;
      values.generale.taglio  = taglio;

      values.unitario.pezzi   = 1;
      values.unitario.taglio  = 100;

      values.extra_info       = extra_info;

      // generale -> calcolato sulla distinta corrente
      // unitario -> calcolato sul singolo pezzo e, nel caso di profili, 1m di lunghezza


      if(infoCOD.classe.des1=='01')
      {
        // profili in alluminio, metto sempre i costi a zero perchÃ¨ sono calcolati a parte
        /*
          non possono essere kit
          generale -> calcolato sulla distinta corrente
          unitario -> 1pezzo, 1m
        */
        values.generale.costo                    += 0; //values.costo + parseFloat(infoCOD.peso_medio);
        values.generale.costo_old                += 0;
        values.generale.prezzo                   += 0; //parseFloat(infoCOD.prezzo);
        values.generale.peso                     += parseFloat(infoCOD.peso*pezzi*taglio/100);
        values.generale.peso_medio               += parseFloat(infoCOD.peso_medio*pezzi*taglio/100);
        values.generale.peso_solo_alluminio      += parseFloat(infoCOD.peso*pezzi*taglio/100);
        values.generale.peso_senza_alluminio     += 0;
        values.generale.costo_senza_allumimio    += 0;

        values.unitario.costo                    += 0; //values.costo + parseFloat(infoCOD.peso_medio);
        values.unitario.costo_old                += 0;
        values.unitario.prezzo                   += 0; //parseFloat(infoCOD.prezzo);
        values.unitario.peso                     += parseFloat(infoCOD.peso);
        values.unitario.peso_medio               += parseFloat(infoCOD.peso_medio);
        values.unitario.peso_solo_alluminio      += parseFloat(infoCOD.peso);
        values.unitario.peso_senza_alluminio     += 0;
        values.unitario.costo_senza_allumimio    += 0;
      }
      else
      {
        if(infoCOD.classe.des1=='02' || infoCOD.classe.des1=='03' || infoCOD.classe.des1=='04' || infoCOD.classe.des1=='17' || infoCOD.classe.des1=='22')
        {
          // profili non in alluminio tagliati a misura
          /*
            non possono essere kit
            generale -> calcolato sulla distinta corrente
            unitario -> 1pezzo, 1m
          */
          if(infoCOD.storico && infoCOD.storico.length>0) // se esiste uno storico prendo i due valori, quello piÃ¹ recente e quello meno recente
          {
            if(infoCOD.storico[0]>0)
            {
              values.generale.costo                    += parseFloat(pezzi*infoCOD.storico[infoCOD.storico.length-1].v*taglio/100);
              values.generale.costo_old                += parseFloat(pezzi*infoCOD.storico[0].v*taglio/100);
              values.generale.prezzo                   += parseFloat(pezzi*infoCOD.prezzo*taglio/100);
              values.generale.peso                     += parseFloat(pezzi*infoCOD.peso*taglio/100);
              values.generale.peso_medio               += parseFloat(pezzi*infoCOD.peso_medio*taglio/100);
              values.generale.peso_solo_alluminio      += 0;
              values.generale.peso_senza_alluminio     += parseFloat(infoCOD.peso*pezzi*taglio/100);;
              values.generale.costo_senza_allumimio    += parseFloat(pezzi*infoCOD.storico[infoCOD.storico.length-1].v*taglio/100);


              values.unitario.costo                    += parseFloat(infoCOD.storico[infoCOD.storico.length-1].v);
              values.unitario.costo_old                += parseFloat(infoCOD.storico[0].v);
              values.unitario.prezzo                   += parseFloat(infoCOD.prezzo);
              values.unitario.peso                     += parseFloat(infoCOD.peso);
              values.unitario.peso_medio               += parseFloat(infoCOD.peso_medio);
              values.unitario.peso_solo_alluminio      += 0;
              values.unitario.peso_senza_alluminio     += parseFloat(infoCOD.peso);
              values.unitario.costo_senza_allumimio    += parseFloat(infoCOD.storico[infoCOD.storico.length-1].v);
            }
            else
            {
              values.generale.costo                    += parseFloat(pezzi*infoCOD.costo*taglio/100);
              values.generale.costo_old                += parseFloat(pezzi*infoCOD.costo*taglio/100);
              values.generale.prezzo                   += parseFloat(pezzi*infoCOD.prezzo*taglio/100);
              values.generale.peso                     += parseFloat(pezzi*infoCOD.peso*taglio/100);
              values.generale.peso_medio               += parseFloat(pezzi*infoCOD.peso_medio*taglio/100);
              values.generale.peso_solo_alluminio      += 0;
              values.generale.peso_senza_alluminio     += parseFloat(infoCOD.peso*pezzi*taglio/100);;
              values.generale.costo_senza_allumimio    += parseFloat(pezzi*infoCOD.costo*taglio/100);

              values.unitario.costo                    += parseFloat(infoCOD.costo);
              values.unitario.costo_old                += parseFloat(infoCOD.costo);
              values.unitario.prezzo                   += parseFloat(infoCOD.prezzo);
              values.unitario.peso                     += parseFloat(infoCOD.peso);
              values.unitario.peso_medio               += parseFloat(infoCOD.peso_medio);
              values.unitario.peso_solo_alluminio      += 0;
              values.unitario.peso_senza_alluminio     += parseFloat(infoCOD.peso);;
              values.unitario.costo_senza_allumimio    += parseFloat(infoCOD.costo);
            }
          }
          else   // se non esiste uno storico prendo il valore salvato in costo
          {
            values.generale.costo                    += parseFloat(pezzi*infoCOD.costo*taglio/100);
            values.generale.costo_old                += parseFloat(pezzi*infoCOD.costo*taglio/100);
            values.generale.prezzo                   += parseFloat(pezzi*infoCOD.prezzo*taglio/100);
            values.generale.peso                     += parseFloat(pezzi*infoCOD.peso*taglio/100);
            values.generale.peso_medio               += parseFloat(pezzi*infoCOD.peso_medio*taglio/100);
            values.generale.peso_solo_alluminio      += 0;
            values.generale.peso_senza_alluminio     += parseFloat(infoCOD.peso*pezzi*taglio/100);;
            values.generale.costo_senza_allumimio    += parseFloat(pezzi*infoCOD.costo*taglio/100);

            values.unitario.costo                    += parseFloat(infoCOD.costo);
            values.unitario.costo_old                += parseFloat(infoCOD.costo);
            values.unitario.prezzo                   += parseFloat(infoCOD.prezzo);
            values.unitario.peso                     += parseFloat(infoCOD.peso);
            values.unitario.peso_medio               += parseFloat(infoCOD.peso_medio);
            values.unitario.peso_solo_alluminio      += 0;
            values.unitario.peso_senza_alluminio     += parseFloat(infoCOD.peso);;
            values.unitario.costo_senza_allumimio    += parseFloat(infoCOD.costo);
          }
        }
        else
        {
          // elementi non tagliati
          /*
            possono essere kit
            generale -> calcolato sulla distinta corrente
            unitario -> 1pezzo
          */

          if(infoEL.tipo_kit=='') // Ã¨ un elemento semplice
          {
            if(typeof infoCOD.storico=='string')
            {
              infoCOD.storico = JSON.parse(infoCOD.storico);
            }

            if(infoCOD.storico!=null && infoCOD.storico.length>0)
            {
              if(infoCOD.storico[0])
              {
                values.generale.costo                    += parseFloat(pezzi*infoCOD.storico[infoCOD.storico.length-1].v);
                values.generale.costo_old                += parseFloat(pezzi*infoCOD.storico[0].v);
                values.generale.prezzo                   += parseFloat(pezzi*infoCOD.prezzo);
                values.generale.peso                     += parseFloat(pezzi*infoCOD.peso);
                values.generale.peso_medio               += parseFloat(pezzi*infoCOD.peso_medio);
                values.generale.peso_solo_alluminio      += 0;
                values.generale.peso_senza_alluminio     += parseFloat(infoCOD.peso*pezzi);
                values.generale.costo_senza_allumimio    += parseFloat(pezzi*infoCOD.storico[infoCOD.storico.length-1].v);

                values.unitario.costo                    += parseFloat(infoCOD.storico[infoCOD.storico.length-1].v);
                values.unitario.costo_old                += parseFloat(infoCOD.storico[0].v);
                values.unitario.prezzo                   += parseFloat(infoCOD.prezzo);
                values.unitario.peso                     += parseFloat(infoCOD.peso);
                values.unitario.peso_medio               += parseFloat(infoCOD.peso_medio);
                values.unitario.peso_solo_alluminio      += 0;
                values.unitario.peso_senza_alluminio     += parseFloat(infoCOD.peso);;
                values.unitario.costo_senza_allumimio    += parseFloat(infoCOD.storico[infoCOD.storico.length-1].v);
              }
              else
              {
                values.generale.costo                    += parseFloat(pezzi*infoCOD.costo);
                values.generale.costo_old                += parseFloat(pezzi*infoCOD.costo);
                values.generale.prezzo                   += parseFloat(pezzi*infoCOD.prezzo);
                values.generale.peso                     += parseFloat(pezzi*infoCOD.peso);
                values.generale.peso_medio               += parseFloat(pezzi*infoCOD.peso_medio);
                values.generale.peso_solo_alluminio      += 0;
                values.generale.peso_senza_alluminio     += parseFloat(infoCOD.peso*pezzi);;
                values.generale.costo_senza_allumimio    += parseFloat(pezzi*infoCOD.costo);

                values.unitario.costo                    += parseFloat(infoCOD.costo);
                values.unitario.costo_old                += parseFloat(infoCOD.costo);
                values.unitario.prezzo                   += parseFloat(infoCOD.prezzo);
                values.unitario.peso                     += parseFloat(infoCOD.peso);
                values.unitario.peso_medio               += parseFloat(infoCOD.peso_medio);
                values.unitario.peso_solo_alluminio      += 0;
                values.unitario.peso_senza_alluminio     += parseFloat(infoCOD.peso);;
                values.unitario.costo_senza_allumimio    += parseFloat(infoCOD.costo);
              }
            }
            else
            {
              values.generale.costo                    += parseFloat(pezzi*infoCOD.costo);
              values.generale.costo_old                += parseFloat(pezzi*infoCOD.costo);
              values.generale.prezzo                   += parseFloat(pezzi*infoCOD.prezzo);
              values.generale.peso                     += parseFloat(pezzi*infoCOD.peso);
              values.generale.peso_medio               += parseFloat(pezzi*infoCOD.peso_medio);
              values.generale.peso_solo_alluminio      += 0;
              values.generale.peso_senza_alluminio     += parseFloat(infoCOD.peso*pezzi);;
              values.generale.costo_senza_allumimio    += parseFloat(pezzi*infoCOD.costo);

              values.unitario.costo                    += parseFloat(infoCOD.costo);
              values.unitario.costo_old                += parseFloat(infoCOD.costo);
              values.unitario.prezzo                   += parseFloat(infoCOD.prezzo);
              values.unitario.peso                     += parseFloat(infoCOD.peso);
              values.unitario.peso_medio               += parseFloat(infoCOD.peso_medio);
              values.unitario.peso_solo_alluminio      += 0;
              values.unitario.peso_senza_alluminio     += parseFloat(infoCOD.peso);;
              values.unitario.costo_senza_allumimio    += parseFloat(infoCOD.costo);
            }
          }
          else  // Ã¨ un kit o gruppo
          {
            if(infoCOD.storico!=null && infoCOD.storico.length>0)
            {
              if(infoCOD.storico[0]>0)
              {
                values.generale.costo                    += parseFloat(pezzi*infoCOD.storico[infoCOD.storico.length-1].v);
                values.generale.costo_old                += parseFloat(pezzi*infoCOD.storico[0].v);
                values.generale.prezzo                   += parseFloat(pezzi*infoCOD.prezzo);
                values.generale.peso                     += parseFloat(pezzi*infoCOD.peso);
                values.generale.peso_medio               += parseFloat(pezzi*infoCOD.peso_medio);
                values.generale.peso_solo_alluminio      += 0;
                values.generale.peso_senza_alluminio     += parseFloat(infoCOD.peso*pezzi);
                values.generale.costo_senza_allumimio    += parseFloat(pezzi*infoCOD.storico[infoCOD.storico.length-1].v);

                values.unitario.costo                    += parseFloat(infoCOD.storico[infoCOD.storico.length-1].v);
                values.unitario.costo_old                += parseFloat(infoCOD.storico[0].v);
                values.unitario.prezzo                   += parseFloat(infoCOD.prezzo);
                values.unitario.peso                     += parseFloat(infoCOD.peso);
                values.unitario.peso_medio               += parseFloat(infoCOD.peso_medio);
                values.unitario.peso_solo_alluminio      += 0;
                values.unitario.peso_senza_alluminio     += parseFloat(infoCOD.peso);;
                values.unitario.costo_senza_allumimio    += parseFloat(infoCOD.storico[infoCOD.storico.length-1].v);
              }
              else //
              {
                values.generale.costo                    += parseFloat(pezzi*infoCOD.costo);
                values.generale.costo_old                += parseFloat(pezzi*infoCOD.costo);
                values.generale.prezzo                   += parseFloat(pezzi*infoCOD.prezzo);
                values.generale.peso                     += parseFloat(pezzi*infoCOD.peso);
                values.generale.peso_medio               += parseFloat(pezzi*infoCOD.peso_medio);
                values.generale.peso_solo_alluminio      += 0;
                values.generale.peso_senza_alluminio     += parseFloat(infoCOD.peso*pezzi);;
                values.generale.costo_senza_allumimio    += parseFloat(pezzi*infoCOD.costo);

                values.unitario.costo                    += parseFloat(infoCOD.costo);
                values.unitario.costo_old                += parseFloat(infoCOD.costo);
                values.unitario.prezzo                   += parseFloat(infoCOD.prezzo);
                values.unitario.peso                     += parseFloat(infoCOD.peso);
                values.unitario.peso_medio               += parseFloat(infoCOD.peso_medio);
                values.unitario.peso_solo_alluminio      += 0;
                values.unitario.peso_senza_alluminio     += parseFloat(infoCOD.peso);;
                values.unitario.costo_senza_allumimio    += parseFloat(infoCOD.costo);
              }
            }
            else //
            {
              values.generale.costo                    += parseFloat(pezzi*infoCOD.costo);
              values.generale.costo_old                += parseFloat(pezzi*infoCOD.costo);
              values.generale.prezzo                   += parseFloat(pezzi*infoCOD.prezzo);
              values.generale.peso                     += parseFloat(pezzi*infoCOD.peso);
              values.generale.peso_medio               += parseFloat(pezzi*infoCOD.peso_medio);
              values.generale.peso_solo_alluminio      += 0;
              values.generale.peso_senza_alluminio     += parseFloat(infoCOD.peso*pezzi);;
              values.generale.costo_senza_allumimio    += parseFloat(pezzi*infoCOD.costo);

              values.unitario.costo                    += parseFloat(infoCOD.costo);
              values.unitario.costo_old                += parseFloat(infoCOD.costo);
              values.unitario.prezzo                   += parseFloat(infoCOD.prezzo);
              values.unitario.peso                     += parseFloat(infoCOD.peso);
              values.unitario.peso_medio               += parseFloat(infoCOD.peso_medio);
              values.unitario.peso_solo_alluminio      += 0;
              values.unitario.peso_senza_alluminio     += parseFloat(infoCOD.peso);;
              values.unitario.costo_senza_allumimio    += parseFloat(infoCOD.costo);
            }


          }
      }
    }
      values.calcolato =  this.InizializzaVARValuesSingle();

      let values1  = this.cloneMyObj(values);

      return values1;
    }


     formattaPosizione(posizione)
    {
      return String(posizione);
    }



getInherit(codice)
{
  
  let calcoli       = this.estraiPezziTaglioAltro(codice);
  let tmp_inherit   = JSON.parse(JSON.stringify(calcoli.extra.inherit));
  
  if(Object.keys(tmp_inherit).length>0)
  {
    return JSON.parse(JSON.stringify(tmp_inherit));
  }

  return {};
}

isInheritEmpty(codice)
{
  let calcoli       = this.estraiPezziTaglioAltro(codice);
  let tmp_inherit   = JSON.parse(JSON.stringify(calcoli.extra.inherit));
  if(Object.keys(tmp_inherit).length>0) return false;
  return true;
}



     ScansionSuperficiale(obj)
    {

      let refEL = this.cloneMyObj( obj);      // contiene una copia dell'elemento di distinta

      let calcolatrice = this.estraiPezziTaglioAltro(refEL.funzione.codice, refEL.rifcode);

      let newObj = {};
      newObj.index                = 1;
      newObj.data                 = this.cloneMyObj( refEL);             // contiene copia dell'elemento della distinta
      newObj.data.extra           = this.cloneMyObj(calcolatrice.extra);

      let infoCOD                 = {};                                   // dovrÃ  contenere copia del codice puntato dall'elemento


      if(calcolatrice.pezzi>0) // procedo all'elaborazione solo se i pezzi sono > 0
      {
        // il codice potrebbe essere presente in piÃ¹ misure
        let filteredX =  this.FISHER_COD.filter(el=> {return el.code.includes(String(refEL.rifcode));});



        if(filteredX.length>0)
        {

            if(filteredX.length>1) // codice multimisura
            {
              // cerco l'elemento corrispondente alla misura
              let filteredXX =  this.FISHER_COD.filter(el=> {return el.code.includes(String(refEL.rifcode))&&el.misura==calcolatrice.taglio;});
              if(filteredXX.length>0)
              {
                  infoCOD = this.cloneMyObj( filteredXX[0]);                     // contiene le caratteristiche del codice puntato dall'elemento
              }
              else
              {
                console.log('ERRORE: '+refEL.rifcode);
                console.log('misura: '+calcolatrice.taglio);
                console.log('numero elementi con questo codice: '+filteredX.length);
                for(let j=0; j<filteredX.length;j++)
                {
                  console.log('--->'+filteredX[j].misura);
                }
                //console.log(JSON.stringify(filteredX));
                return 0;
              }
            }
            else  // codice monomisura
            {
              infoCOD = this.cloneMyObj( filteredX[0]);                     // contiene le caratteristiche del codice puntato dall'elemento
            }

            newObj.data.code            = this.cloneMyObj( infoCOD);           // contiene l'elemento della distinta

            newObj.data.name            = infoCOD.descrizione.id;

            let values1 = this.InizializzaVARValues();
            let values2 = {};

            // controllo che il COD non sia privo di costo
            newObj.allarme_costo = infoCOD.costo>0?false:true;
            //if(newObj.allarme_costo)
          //  {
          //    console.log(newObj.data.name+': costo nullo!');
          //  }




            ////////////////////////////////////////////////////////////////////////////
            // passata in avanti, carico solamente i costi da smeup
            values2 = this.InserisciValoriELEMENTO(refEL, infoCOD, values1, 0);
            ////////////////////////////////////////////////////////////////////////////

            let values  = this.cloneMyObj( values2);
            //if(copy.rifcode=='271581') console.log(values);

            newObj.data.values      = values;

            //newObj.data.values_unit = values.unit;

            //console.log(values);

            newObj.data.pos    = {l0: '', l1: '', l2: '', l3: ''};


            let elaborazione   = this.estraiPezziTaglioAltro(newObj.data.funzione.codice, newObj.data.code);

            //newObj.data.pezzi  = parseInt(elaborazione.pezzi);

            if(filteredX.length>1)
            {
              let name = String(infoCOD.misura);
              newObj.data.name += ' ['+name+']';
            }

            newObj.data.misura      = infoCOD.misura;
            newObj.data.costoSMEUP  = infoCOD.costo;
            newObj.data.errore      =  '';
            if(newObj.data.costoSMEUP==0)
            {
              newObj.data.errore='costo su SMEUP mancante';
            }



            newObj.data.vettore = elaborazione.vettore;
            newObj.data.nota    = elaborazione.nota;
            newObj.data.extra   = JSON.parse(JSON.stringify(elaborazione.extra));

            let parent_code            =  '';
            let grandparent_code       =  '';
            let greatgrandparent_code  =  '';
            let parent_key             =  '';
            let grandparent_key        =  '';



            if(refEL.livello=='0') // il codice EL un livello 0, pu solo avere figli
            {
              newObj.data.pos.l0 = this.formattaPosizione(refEL.posizione);
              //newObj.data.cos.c0 = formattaCosto(values.costo);
              //console.log(  newObj.data.name+': '+values.costo);
              newObj.data.extra.inherit = this.getInherit(refEL.funzione.codice);
            }

            if(refEL.livello=='1') // il codice EL Ã¨ un livello 1, ha padre e puÃ² avere figli
            {
              let parent          = this.FISHER_EL.filter(el=> {return el.key==(refEL.parent_key);});
              parent_code         = parent[0].key;


              newObj.data.pos.l0  = this.formattaPosizione(parent[0].posizione);
              newObj.data.pos.l1  = this.formattaPosizione(refEL.posizione);
              //newObj.data.cos.c1  = formattaCosto(gain*values.costo);
              //newObj.data.cos.u1  = formattaCosto(parseFloat(parseFloat(gain*values.costo)/newObj.data.pezzi));
              //console.log('u1 '+parseFloat(parseFloat(values.costo)/newObj.data.pezzi));
              if(this.isInheritEmpty(refEL.funzione.codice))
              {
                if(!this.isInheritEmpty(parent[0].funzione.codice))
                  newObj.data.extra.inherit = this.getInherit(parent[0].funzione.codice);
              }
            }

            if(refEL.livello=='2')
            {
              let parent          = this.FISHER_EL.filter(el=> {return el.key==(refEL.parent_key);});
              let grandparent     = this.FISHER_EL.filter(el=> {return el.key==(parent[0].parent_key);});
              let parent_code         = parent[0].key;
              let grandparent_code    = grandparent[0].key;
              let parent_key          = parent[0].key;
              let grandparent_key     = grandparent[0].key;

              newObj.data.pos.l0  = this.formattaPosizione(grandparent[0].posizione);
              newObj.data.pos.l1  = this.formattaPosizione(parent[0].posizione);
              newObj.data.pos.l2  = this.formattaPosizione(refEL.posizione);
              //newObj.data.cos.c2  = formattaCosto(gain*values.costo);
              //newObj.data.cos.u2  = formattaCosto(parseFloat(parseFloat(gain*values.costo)/newObj.data.pezzi));
              if(this.isInheritEmpty(refEL.funzione.codice))
              {
                if(!this.isInheritEmpty(parent[0].funzione.codice))
                  newObj.data.extra.inherit = this.getInherit(parent[0].funzione.codice);
                else
                  {
                    if(!this.isInheritEmpty(grandparent[0].funzione.codice))
                      newObj.data.extra.inherit = this.getInherit(grandparent[0].funzione.codice);
                  }  
              }
            }

            if(refEL.livello=='3')
            {
              let parent          = this.FISHER_EL.filter(el=> {return el.key==(refEL.parent_key);});
              let grandparent     = this.FISHER_EL.filter(el=> {return el.key==(parent[0].parent_key);});
              let greatgrandparent= this.FISHER_EL.filter(el=> {return el.key==(grandparent[0].parent_key);});

              let parent_code           = parent[0].key;
              let grandparent_code      = grandparent[0].key;
              let greatgrandparent_code = greatgrandparent[0].key;

              newObj.data.pos.l0  = this.formattaPosizione(greatgrandparent[0].posizione);
              newObj.data.pos.l1  = this.formattaPosizione(grandparent[0].posizione);
              newObj.data.pos.l2  = this.formattaPosizione(parent[0].posizione);
              newObj.data.pos.l3  = this.formattaPosizione(refEL.posizione);

              //newObj.data.cos.c3  = formattaCosto(gain*values.costo);
              //newObj.data.cos.u3  = formattaCosto(parseFloat(parseFloat(gain*values.costo)/newObj.data.pezzi));

              if(this.isInheritEmpty(refEL.funzione.codice))
              {
                if(!this.isInheritEmpty(parent[0].funzione.codice))
                  newObj.data.extra.inherit = this.getInherit(parent[0].funzione.codice);
                else
                  {
                    if(!this.isInheritEmpty(grandparent[0].funzione.codice))
                      newObj.data.extra.inherit = this.getInherit(grandparent[0].funzione.codice);
                    else
                      {
                        if(!this.isInheritEmpty(greatgrandparent[0].funzione.codice))
                          newObj.data.extra.inherit = this.getInherit(greatgrandparent[0].funzione.codice);
                      }  
                  }  
              }
            }


            //console.log(filteredX.length+': '+xq+'-->'+newObj.data.code.code);
            //console.log(this.LISTA_BOM_TOTALE.length);
            //if(newObj.data.costoSMEUP==0)
            //  console.log(newObj.data.name+'->>>>'+newObj.data.errore);


            newObj.data.parents = {parent_code:parent_code, grandparent_code:grandparent_code, greatgrandparent_code:greatgrandparent_code};
            //newObj.data.key     = {parent_code:parent_code, grandparent_code:grandparent_code, greatgrandparent_code:greatgrandparent_code};
            let id = this.LISTA_BOM_TOTALE.length;
            newObj.index = id;
            this.LISTA_BOM_TOTALE.push(newObj);
        }
      }

    }


     estraiPezziTaglioAltro(funzioneX, cod='')
    {
      let pezzi       = 0;
      let taglio      = 0;
      let vettore     = [];
      let nota        = '';
      let distingui   = {};
      let riferimento_taglio = '';

      let extra       = {}; 
      extra.inherit   = {};


      //if(typeof riferimento_taglio == 'undefined') let riferimento_taglio = '';


      let outfunzioneelemento = {};
      let funzione    = String(funzioneX);
      funzione = funzione.replaceAll('$',' \n');
      funzione = this.removeTags(funzione);
      try
      {        
        eval(funzione.replaceAll('$', ''));
      }
      catch (error)
      {

        console.log('--------------');
        console.log(error);
        console.log('---');
        console.log('[CODICE]: '+cod.code);
        console.log('[FUNZIONE]: '+funzione);
        console.log('[ERRORE]: '+error);

        console.log('[distingui]: ');
        console.log(JSON.stringify(distingui));
        console.log('');

      }
      outfunzioneelemento.pezzi         = pezzi;
      outfunzioneelemento.taglio        = taglio;
      outfunzioneelemento.vettore       = vettore;
      outfunzioneelemento.nota          = nota;
      outfunzioneelemento.extra         = JSON.parse(JSON.stringify(extra));

      outfunzioneelemento.extra_info    = JSON.parse(JSON.stringify(distingui));
      outfunzioneelemento.extra_info.riferimento_taglio = riferimento_taglio;
      //console.log(outfunzioneelemento);
      return outfunzioneelemento;
    }


     removeTags(str) {
        if ((str===null) || (str===''))
            return false;
        else
            str = str.toString();
        return str.replace( /(<([^>]+)>)/ig, '');
    }

  }
 
 
