import { CommonModule } from '@angular/common';
import { Component, inject, signal } from '@angular/core';
import { RouterLink } from '@angular/router';
import { FormsModule } from '@angular/forms'; 
import { EventiService } from '../../services/eventi.service';
import { Evento } from '../../models/evento';


@Component({
  selector: 'app-lista-eventi',
  imports: [CommonModule, RouterLink, FormsModule],
  templateUrl: './lista-eventi.html',
  styleUrl: './lista-eventi.css',
})
export class ListaEventi {
  private eventiService = inject(EventiService);

  eventiCorrenti = signal<Evento[]>([]); 
  indice = signal<number>(0); 
  pageSize = 3; 

  isLoading = signal<boolean>(true);
  errorMessage = signal<string | null>(null);

  filtroTitolo: string = '';
  filtroCategoria: string = '';

  isFormVisible = signal<boolean>(false);
  isEditing = signal<boolean>(false);
  idInModifica = signal<number | null>(null);
  formData: Partial<Evento> = {};

  async ngOnInit() {
    await this.caricaPagina();
  }

  async caricaPagina() {
    this.isLoading.set(true); 
    this.errorMessage.set(null);
    try {
      const dati = await this.eventiService.getEventiPaginati(
        this.indice(), 
        this.pageSize, 
        this.filtroTitolo, 
        this.filtroCategoria
      );
      this.eventiCorrenti.set(dati);
    } catch (e) {
      this.errorMessage.set('Errore nel recupero lezioni');
    } finally {
      this.isLoading.set(false);
    }
  }

  async paginaAvanti() {
    this.indice.update(i => i + 1); 
    await this.caricaPagina(); 
  }

  async paginaIndietro() {
    if (this.indice() > 0) { 
      this.indice.update(i => i - 1); 
      await this.caricaPagina(); 
    }
  }

  async applicaFiltri() {
    this.indice.set(0); 
    await this.caricaPagina(); 
  }

  mostraFormInserimento() {
    this.resetForm(); 
    this.isEditing.set(false); 
    this.isFormVisible.set(true); 
  }

  attivaModifica(e: Evento) {
    this.formData = { ...e }; 
    this.idInModifica.set(e.id); 
    this.isEditing.set(true); 
    this.isFormVisible.set(true); 
  }

  nascondiForm() {
    this.isFormVisible.set(false); 
    this.resetForm(); 
  }

  resetForm() {
    this.formData = { titolo: '', dataOra: undefined, descrizione: '', categoria: 'Yoga', capacitaMassima: undefined, luogo: '' };
    this.idInModifica.set(null); 
  }

  async salva() {
    try {
      if (this.isEditing() && this.idInModifica() !== null) {
        await this.eventiService.modificaEvento(this.idInModifica()!, this.formData);
      } else {
        await this.eventiService.creaNuovoEvento(this.formData as any);
      }
      this.nascondiForm(); 
      await this.caricaPagina(); 
    } catch (e) {
      alert('Errore durante il salvataggio.');
    }
  }

  async elimina(id: number) {
    if (confirm('Confermi di voler eliminare questo evento?')) {
      try {
        await this.eventiService.eliminaEvento(id); 
        alert("Evento eliminato con successo.")
        await this.caricaPagina(); 
      } catch (e) {
        alert("Errore durante l'eliminazione.");
      }
    }
  }


}
