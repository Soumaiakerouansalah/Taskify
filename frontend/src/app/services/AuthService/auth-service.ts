import { Inject, Injectable, PLATFORM_ID } from '@angular/core'; 
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import { isPlatformBrowser } from '@angular/common';

@Injectable({
  providedIn: 'root'
})
export class AuthService {

  private apiUrl =`http://localhost:8083/api/auth`; 

  constructor(
    private http: HttpClient,
    @Inject(PLATFORM_ID) private platformId: Object
  ) {}
getUser(): any | null {
   if (isPlatformBrowser(this.platformId)) {
  const userString = localStorage.getItem('user');
  return userString ? JSON.parse(userString) : null;
   }
}



  login(email: string, password: string): Observable<any> {
    return this.http.post(`${this.apiUrl}/login`, { email, password });
  }

 


  logout(): void {
    if (isPlatformBrowser(this.platformId)) {
      localStorage.removeItem('user');   // supprime les infos utilisateur
      localStorage.removeItem('token');  // supprime le token si présent
    }
  }

}