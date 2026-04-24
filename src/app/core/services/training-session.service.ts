import { Injectable } from '@angular/core';
import { Observable, map, switchMap, of, throwError } from 'rxjs';
import { LocalStorageService } from './local-storage.service';
import { TrainingSession } from '../models/training-session.model';

@Injectable({
  providedIn: 'root'
})
export class TrainingSessionService {
  private readonly STORAGE_KEY = 'training_sessions';

  constructor(private localStorageService: LocalStorageService) { }

  /**
   * Recupera la lista di tutte le sessioni di allenamento svolte
   */
  getAllSessions(): Observable<TrainingSession[]> {
    return this.localStorageService.getItem<TrainingSession[]>(this.STORAGE_KEY).pipe(
      map(sessions => sessions || [])
    );
  }

  /**
   * Recupera una singola sessione di allenamento tramite il suo ID
   */
  getSessionById(id: string): Observable<TrainingSession | undefined> {
    return this.getAllSessions().pipe(
      map(sessions => sessions.find(s => s.id === id))
    );
  }

  /**
   * Crea una nuova sessione di allenamento (POST)
   */
  createSession(session: TrainingSession): Observable<TrainingSession> {
    return this.getAllSessions().pipe(
      switchMap(sessions => {
        const newSession = {
          ...session,
          id: session.id || (window.crypto && crypto.randomUUID ? crypto.randomUUID() : Date.now().toString())
        };
        const updatedSessions = [...sessions, newSession];
        
        return this.localStorageService.setItem(this.STORAGE_KEY, updatedSessions).pipe(
          map(() => newSession)
        );
      })
    );
  }

  /**
   * Aggiorna una sessione di allenamento esistente (UPDATE)
   */
  updateSession(updatedSession: TrainingSession): Observable<TrainingSession> {
    return this.getAllSessions().pipe(
      switchMap(sessions => {
        const index = sessions.findIndex(s => s.id === updatedSession.id);
        if (index === -1) {
          return throwError(() => new Error(`Session with ID ${updatedSession.id} not found`));
        }

        const updatedSessions = [...sessions];
        updatedSessions[index] = updatedSession;

        return this.localStorageService.setItem(this.STORAGE_KEY, updatedSessions).pipe(
          map(() => updatedSession)
        );
      })
    );
  }

  /**
   * Elimina una sessione di allenamento tramite il suo ID (DELETE)
   */
  deleteSession(id: string): Observable<boolean> {
    return this.getAllSessions().pipe(
      switchMap(sessions => {
        const initialLength = sessions.length;
        const updatedSessions = sessions.filter(s => s.id !== id);

        if (updatedSessions.length === initialLength) {
          return of(false); // Nessuna sessione eliminata
        }

        return this.localStorageService.setItem(this.STORAGE_KEY, updatedSessions).pipe(
          map(() => true)
        );
      })
    );
  }
}
