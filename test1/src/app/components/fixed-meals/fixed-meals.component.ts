import { Component, OnInit } from '@angular/core';
import { RouterOutlet } from '@angular/router';

@Component({
  selector: 'app-fixed-meals',
  imports: [RouterOutlet],
  templateUrl: './fixed-meals.component.html',
  styleUrl: './fixed-meals.component.scss'
})
 export class FixedMealsComponent{}



//  implements OnInit {
  
//   ngOnInit(): void {
//     const darkModeToggle = document.querySelector('input[type="checkbox"]#dark-toggle') as HTMLInputElement;
//     darkModeToggle?.addEventListener('click', this.darkModeListener);
//   }

//   darkModeListener() {
//     document.querySelector("html")?.classList.toggle("dark");
//   }
 




