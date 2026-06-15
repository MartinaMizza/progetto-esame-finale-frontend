import { CommonModule } from '@angular/common';
import { Component, inject, signal } from '@angular/core';
import { RouterLink, ActivatedRoute } from '@angular/router';
import { FormsModule } from '@angular/forms'; 
import { EventiService } from '../../services/eventi.service';
import { Evento } from '../../models/evento';

@Component({
  selector: 'app-dettagli-evento',
  imports: [CommonModule, RouterLink],
  templateUrl: './dettagli-evento.html',
  styleUrl: './dettagli-evento.css',
})
export class DettagliEvento {
  private route = inject(ActivatedRoute);
  private eventiService = inject(EventiService);

  evento = signal<Evento | null>(null);
  isLoading = signal<boolean>(true);

  async ngOnInit() {
    const id = this.route.snapshot.paramMap.get('id');
    
    if (id) {
      try {
        const data = await this.eventiService.dettagliEvento(Number(id));
        this.evento.set(data);
      } catch (e) {
        alert('Errore nel caricamento dei dettagli');
      } finally {
        this.isLoading.set(false);
      }
    }
  }

  async prenota() {
    const current = this.evento();
    
    if (!current) return; 
    
    try {
      await this.eventiService.prenotaPosto(current.id);
      
      alert('Prenotazione completata con successo!');
      
      const updated = await this.eventiService.dettagliEvento(current.id);
      this.evento.set(updated);
      
    } catch (error: any) {
      if (error.status === 409) {
        alert("Spiacenti, i posti sono esauriti!");
        
        const updated = await this.eventiService.dettagliEvento(current.id);
        this.evento.set(updated); 
      } else {
        alert("Errore durante la prenotazione.");
      }
    }
  }
}
