export interface Evento {
    id: number;
    titolo: string;
    descrizione: string;
    dataOra: Date;
    luogo: string;
    categoria: string;
    capacitaMassima: number;
    iscrittiAttuali: number;
}
