import { Routes } from '@angular/router';
import { ListaEventi } from './components/lista-eventi/lista-eventi';
import { DettagliEvento } from './components/dettagli-evento/dettagli-evento';

export const routes: Routes = [
    {
        path: '', component: ListaEventi
    },
    {
        path: 'lista-eventi', component: ListaEventi
    },
    {
        path:'evento/:id', component: DettagliEvento
    },
    {
        path: '**', redirectTo: 'lista-eventi'
    }
];
