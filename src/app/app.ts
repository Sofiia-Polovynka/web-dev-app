import { Component, signal } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { Layout} from './components/layout/layout';

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [RouterOutlet, Layout],
  templateUrl: './app.html',
  styleUrl: './app.css'
})
export class App {
 title :string = 'It-news-angular-app';
 appTitle :string = 'Web Development Project'
}
