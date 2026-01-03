import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { IonContent, IonHeader, IonTitle, IonToolbar, IonButtons, IonBackButton, IonList, IonListHeader, IonLabel, IonItem, IonIcon, IonToggle } from '@ionic/angular/standalone';
import { RouterModule } from '@angular/router';
import { addIcons } from 'ionicons';
import { personCircleOutline, lockClosedOutline, exitOutline, colorPaletteOutline, notificationsOutline, languageOutline } from 'ionicons/icons';

@Component({
  selector: 'app-settings',
  templateUrl: './settings.page.html',
  styleUrls: ['./settings.page.scss'],
  standalone: true,
  imports: [IonToggle, IonIcon, IonItem, IonLabel, IonListHeader, IonList, IonBackButton, IonButtons, IonContent, IonHeader, IonTitle, IonToolbar, CommonModule, FormsModule, RouterModule]
})
export class SettingsPage implements OnInit {

  public darkMode: boolean = false;

  constructor() { 
    addIcons({personCircleOutline,lockClosedOutline,exitOutline,colorPaletteOutline,notificationsOutline,languageOutline
    });
  }

  ngOnInit() {
    const savedTheme = localStorage.getItem('theme');
    
    if (savedTheme === 'dark') {
      this.darkMode = true;
      document.body.classList.add('dark');
    } else {
      this.darkMode = false;
      document.body.classList.remove('dark');
    }
  }

  toggleDarkMode(event: any) {
    this.darkMode = event.detail.checked;
    
    document.body.classList.toggle('dark', this.darkMode);
    
    localStorage.setItem('theme', this.darkMode ? 'dark' : 'light');
  }

  
}
