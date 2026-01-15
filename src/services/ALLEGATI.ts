import { KokosService, SmeupDataRow } from "@sme.up/kokos-sdk-node";

import { upAllDeck } from "../rules/libGibus/globe/uploadToGlobe";

const ALLEGATI: KokosService = {
  methods: {
    upAllDeck: upAllDeck,
  },
};

export default ALLEGATI;
