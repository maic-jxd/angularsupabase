import { Injectable, inject } from '@angular/core';
import { SupabaseService } from '../config/supabase.service';
import { SignUpWithPasswordCredentials } from '@supabase/supabase-js';

@Injectable({ providedIn: 'root' })
export class AuthService {
  private _supabaseClient = inject(SupabaseService).supabaseClient;

  async register(credentials: SignUpWithPasswordCredentials) {
    return await this._supabaseClient.auth.signUp({
      ...credentials,
      options: {
        emailRedirectTo: 'http://localhost:4200/auth/login'
      }
    });
  }

  async login(credentials: { email: string, password: string }) {
    return await this._supabaseClient.auth.signInWithPassword({
      email: credentials.email,
      password: credentials.password
    });
  }

  async logout() {
    return await this._supabaseClient.auth.signOut();
  }

  async session() {
    return await this._supabaseClient.auth.getSession();
  }

}
