import { Component, signal } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { Login } from "./login/login";
import { NewLogin } from "./new-login/new-login";


@Component({
  selector: 'app-root',
  imports: [RouterOutlet, Login, NewLogin],
  templateUrl: './app.html',
  styleUrl: './app.css'
})
export class App {
  protected readonly title = signal('gosure');
}
