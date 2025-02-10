import { serverRoutes } from './../app.routes.server';
import { HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { ActivatedRoute } from '@angular/router';
import { Observable } from 'rxjs';

@Injectable({
  providedIn: 'root'
})
export class MealsService {

  constructor(private _HttpClient: HttpClient ) { }


  getAllCategories(): Observable<any> {
    return this._HttpClient.get('https://www.themealdb.com/api/json/v1/1/list.php?c=list');
  }

  getMealsByCategory(categore:string): Observable<any> {
    if(categore == 'all')
    
      return this._HttpClient.get(`https://www.themealdb.com/api/json/v1/1/search.php?s=`

      );
    
   return this._HttpClient.get(`https://www.themealdb.com/api/json/v1/1/filter.php?c=${categore}`);
  }

 
}
