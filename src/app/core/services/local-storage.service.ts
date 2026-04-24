import { Injectable } from '@angular/core';
import { Observable, of, throwError } from 'rxjs';

@Injectable({
  providedIn: 'root'
})
export class LocalStorageService {
  setItem<T>(key: string, value: T): Observable<T> {
    try {
      const serializedValue = JSON.stringify(value);
      localStorage.setItem(key, serializedValue);
      return of(value);
    } catch (error) {
      return throwError(() => new Error(`Error setting item ${key} in localStorage: ${error}`));
    }
  }

  getItem<T>(key: string): Observable<T | null> {
    try {
      const item = localStorage.getItem(key);
      if (item) {
        return of(JSON.parse(item) as T);
      }
      return of(null);
    } catch (error) {
      return throwError(() => new Error(`Error getting item ${key} from localStorage: ${error}`));
    }
  }

  removeItem(key: string): Observable<void> {
    try {
      localStorage.removeItem(key);
      return of(undefined);
    } catch (error) {
      return throwError(() => new Error(`Error removing item ${key} from localStorage: ${error}`));
    }
  }

  updateItem<T>(key: string, updateFn: (currentValue: T | null) => T): Observable<T> {
    try {
      const item = localStorage.getItem(key);
      const currentValue = item ? (JSON.parse(item) as T) : null;
      const newValue = updateFn(currentValue);
      localStorage.setItem(key, JSON.stringify(newValue));
      return of(newValue);
    } catch (error) {
      return throwError(() => new Error(`Error updating item ${key} in localStorage: ${error}`));
    }
  }
}
