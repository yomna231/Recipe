import { Component } from '@angular/core';
import { MealsService } from '../../services/meals.service';
import { ActivatedRoute, RouterLink } from '@angular/router';
import { Router } from '@angular/router';

@Component({
  selector: 'app-meal',
  imports: [RouterLink],
  templateUrl: './meal.component.html',
  styleUrl: './meal.component.scss'
})
export class MealComponent {

  categories: any;
  meals: any;
  selectedCategory:any;

  constructor(private _MealsService: MealsService, private _ActivatedRoute: ActivatedRoute ,private _Router:Router) { }

  ngOnInit(): void {
    if (typeof document != 'undefined') {
      this._MealsService.getAllCategories().subscribe((resp) => {
        this.categories = resp.meals;
      });
    }

    this._ActivatedRoute.paramMap.subscribe((params) => {
      // console.log(params.get('categoryName'));
      const categoryName = params.get('categoryName');

      if (categoryName) {
        this._MealsService.getMealsByCategory(categoryName).subscribe((resp) => {
          this.meals = resp.meals;
        })
      }
    })



  }
  onCategoryChange(event: Event){
    const selectElement=event.target as HTMLSelectElement;
     const category=selectElement.value;


     this.selectedCategory=category;
  this._Router.navigate(['/category',category]);

   
   
  }


  getFirstToWords(text:string):string{
    if (!text) return'';
    const words = text.split(' ');
    return words.slice(0,2).join(' ');

  }
}

