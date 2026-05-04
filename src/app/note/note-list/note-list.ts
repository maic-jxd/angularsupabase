import { Component, inject, OnInit, signal } from '@angular/core';
import { Router } from '@angular/router';
import { FormBuilder, ReactiveFormsModule, Validators } from '@angular/forms';

import { HomeService } from '../note.service';

interface INote {
  id: string;
  title: string;
  description: string;
  user_id: string;
}

@Component({
  selector: 'app-note-list',
  imports: [ReactiveFormsModule],
  templateUrl: './note-list.html',
  styles: ``,
})

export class NoteList implements OnInit {

  private homeService = inject(HomeService);

  private _formBuilder = inject(FormBuilder);
  private _router = inject(Router);

  notes = signal<INote[]>([]);
  noteSelected: INote | null = null;

  ngOnInit(): void {
    this.homeService.getNotes().then((response) => {
      this.notes.set(response.data || []);
    });
  }

  addNoteForm = this._formBuilder.group({
    title: this._formBuilder.control('', [
      Validators.required, Validators.minLength(3)
    ]),
    description: this._formBuilder.control('', [
      Validators.required, Validators.minLength(10)
    ]),
  });

  editNote(note: INote) {
    this.noteSelected = note;
    this.addNoteForm.setValue({
      title: note.title,
      description: note.description
    });
  }

  async saveNote() {
    if (this.addNoteForm.invalid) return;

    const { title, description } = this.addNoteForm.value;

    if (this.noteSelected) {
      // MODO EDICIÓN
      await this.homeService.updateNote(this.noteSelected.id, title!, description!);
      this.noteSelected = null;
    } else {
      // MODO CREACIÓN
      await this.homeService.addNote(title!, description!);
    }
    this.addNoteForm.reset();
    this.ngOnInit();
  }

  cancelEdit() {
    this.noteSelected = null;
    this.addNoteForm.reset();
  }

  async deleteNote(id: string) {
    const confirmacion = confirm('¿Seguro que quieres eliminar la nota?');
    if (confirmacion) {
      const { error } = await this.homeService.deleteNote(id);
      if (error) {
        console.log('Error al eliminar la nota:', error);
        return;
      }
      this.notes.update((notes) => notes.filter((note) => note.id !== id));
    }
  }

  logout() {
    const confirmacion = confirm('¿Seguro que quieres cerrar sesión?');
    if (confirmacion) {
      this.homeService.sessionOut();
      this._router.navigate(['/login']);
    }
  }
}
