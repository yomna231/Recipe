import { Routes } from '@angular/router';
import { FixedMealsComponent } from './components/fixed-meals/fixed-meals.component';
import { MealComponent } from './components/meal/meal.component';

export const routes: Routes = [
    {
        path: '', component: FixedMealsComponent,title:'home',
        children: [
            { path: '', redirectTo: 'category/all', pathMatch: 'full' ,title:'All'},
            { path: 'category/:categoryName', component: MealComponent,},
        ],

    }
];
