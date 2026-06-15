import { HttpClient, HttpParams } from '@angular/common/http';
import { inject, Injectable } from '@angular/core';
import { Evento } from '../models/evento';
import { firstValueFrom } from 'rxjs';

@Injectable({
  providedIn: 'root',
})
export class EventiService {
   private readonly http = inject(HttpClient);
   private readonly baseUrl = 'http://localhost:8080/api/eventi';

   async getEventiPaginati(page: number, size: number, titolo?: string, categoria?: string): Promise<Evento[]> {
    let params = new HttpParams()
      .set('page', page.toString())
      .set('size', size.toString());
    if (titolo) params = params.set('titolo', titolo);
    if (categoria) params = params.set('categoria', categoria);

    return firstValueFrom(this.http.get<Evento[]>(this.baseUrl, { params }));
  }

  async dettagliEvento(id: number | null): Promise<Evento> {
    try {
      const url = `${this.baseUrl}/${id}`;
      
      const response = this.http.get<Evento>(url);
      const evento = await firstValueFrom(response);
      
      return evento;

    } catch (error) {
      console.error(`Errore nel recupero dei dettagli dell'evento con ID ${id}:`, error);
      throw error;
    }
  }

  async creaNuovoEvento(evento: Omit<Evento, 'id'>): Promise<Evento> {
    try {
      
      const response = this.http.post<Evento>(this.baseUrl, evento);
      const creaNuovoEvento = await firstValueFrom(response);
      
      return creaNuovoEvento;

    } catch (error) {
      console.error('Errore durante la creazione di un nuovo evento:', error);
      throw error;
    }
  }

  async modificaEvento(id: number, evento: Partial<Evento>): Promise<Evento> {
    try {
      const url = `${this.baseUrl}/${id}`;
      
      const response = this.http.put<Evento>(url, evento);
      const eventoModificato = await firstValueFrom(response);
      
      return eventoModificato;

    } catch (error) {
      console.error(`Errore durante l'aggiornamento dell'evento con ID ${id}:`, error);
      throw error;
    }
  }

  async eliminaEvento(id: number): Promise<void> {
    return firstValueFrom(this.http.delete<void>(`${this.baseUrl}/${id}`));
  }

  async prenotaPosto(id: number): Promise<Evento> {
    try {
      const url = `${this.baseUrl}/${id}/iscrizioni`;
      
      const response = this.http.post<Evento>(url, {});
      const postoPrenotato = await firstValueFrom(response);
      
      return postoPrenotato;

    } catch (error) {
      console.error(`Errore durante la prenotazione del posto all'evento con ID ${id}:`, error);
      throw error;
    }
  }
}

