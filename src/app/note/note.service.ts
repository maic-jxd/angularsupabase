import { inject, Injectable } from '@angular/core';
import { SupabaseService } from '../config/supabase.service';

@Injectable({ providedIn: 'root' })

export class HomeService {
  private _supabaseClient = inject(SupabaseService).supabaseClient;

  async getNotes() {
    return await this._supabaseClient
      .from('note')
      .select('*')
      .eq('user_id', (await this._supabaseClient.auth.getSession()).data.session?.user?.id)
      .order('created_at', { ascending: false });
  }

  async addNote(title: string, description: string) {
    return await this._supabaseClient.from('note').insert({
      title,
      description,
      user_id: (await this._supabaseClient.auth.getSession()).data.session?.user?.id,
    });
  }

  async updateNote(id: string, title: string, description: string) {
    return await this._supabaseClient.from('note').update({
      title,
      description,
    }).eq('id', id);
  }

  async deleteNote(id: string) {
    return await this._supabaseClient.from('note').delete().eq('id', id);
  }

  sessionOut() {
    return this._supabaseClient.auth.signOut();
  }
}
