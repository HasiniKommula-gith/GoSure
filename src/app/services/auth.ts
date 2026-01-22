import { HttpClient, HttpErrorResponse, HttpHeaders } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { BehaviorSubject, catchError, Observable, tap, throwError } from 'rxjs';

@Injectable({
  providedIn: 'root',
})
export class Auth {
  private apiUrl = 'https://dev.gosure.ai/api/v1/users/login';
  private userDataSource = new BehaviorSubject<any>(null);
  currentUserData = this.userDataSource.asObservable();

  constructor(private http: HttpClient) {}

  login(credentials: any): Observable<any> {
    const httpOptions = {
      headers: new HttpHeaders({
        'Content-Type': 'application/json',
        'x-tenant': 'vertis',
      }),
    };

    return this.http.post<any>(this.apiUrl, credentials, httpOptions).pipe(
      tap((response) => {
        console.log('Login successful:', response);

        if (response && (response.token || response.jwt)) {
          const token = response.token || response.jwt;
          localStorage.setItem('auth_token', token);
        }
      }),
      catchError(this.handleError),
    );
  }

  private handleError(error: HttpErrorResponse) {
    let errorMessage = 'An unknown error occurred!';

    if (error.error instanceof ErrorEvent) {
      errorMessage = `Error: ${error.error.message}`;
    } else {
      if (error.status === 401) {
        errorMessage = 'Invalid username or password. Please check your credentials.';
      } else {
        errorMessage = `Error Code: ${error.status}\nMessage: ${error.message}`;
      }
    }

    console.error(errorMessage);
    return throwError(() => new Error(errorMessage));
  }

  logout(): void {
    localStorage.removeItem('auth_token');
  }

  isLoggedIn(): boolean {
    return !!localStorage.getItem('auth_token');
  }

  setUserData(data: any) {
    this.userDataSource.next(data);

    localStorage.setItem('user_profile', JSON.stringify(data));
  }

  getUserData() {
    const data = localStorage.getItem('user_profile');
    return data ? JSON.parse(data) : null;
  }
}
