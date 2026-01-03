import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { addIcons } from 'ionicons'; 
import { camera, search, chatboxEllipses, close } from 'ionicons/icons';
import { RouterModule } from '@angular/router';
import { IonContent, IonHeader, IonTitle, IonToolbar, IonNote, IonFab, IonFabButton, IonIcon, IonItem, IonAvatar, IonLabel, IonList, IonButtons, IonButton } from '@ionic/angular/standalone';

@Component({
  selector: 'app-chats',
  templateUrl: './chats.page.html',
  styleUrls: ['./chats.page.scss'],
  standalone: true,
  imports: [IonButton, IonButtons, IonList, IonLabel, IonAvatar, IonItem, IonIcon, IonFabButton, IonFab, IonNote, IonContent, IonHeader, IonTitle, IonToolbar, CommonModule, FormsModule, RouterModule]
})
export class ChatsPage implements OnInit {

  constructor() { 
    addIcons({camera,close,search,chatboxEllipses});
  }

  ngOnInit() {}
    
  
}