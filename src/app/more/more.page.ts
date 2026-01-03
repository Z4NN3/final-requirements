import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { RouterModule, Router } from '@angular/router';
import { IonContent, IonHeader, IonToolbar, IonIcon, IonLabel, IonItem, IonListHeader, IonList, IonAvatar } from '@ionic/angular/standalone';
import { addIcons } from 'ionicons';
import { 
  starOutline, happyOutline, callOutline, bookmarksOutline,
  personAddOutline, settingsOutline, informationCircleOutline, helpCircleOutline
} from 'ionicons/icons';


@Component({
  selector: 'app-more',
  templateUrl: './more.page.html',
  styleUrls: ['./more.page.scss'],
  standalone: true,
  imports: [IonAvatar, IonList, IonListHeader, IonItem, IonLabel, IonIcon, IonContent, IonHeader, IonToolbar, CommonModule, FormsModule,  RouterModule]
})
export class MorePage implements OnInit {

  constructor(private router: Router) {
    addIcons({happyOutline,callOutline,bookmarksOutline,personAddOutline,settingsOutline,informationCircleOutline,starOutline,helpCircleOutline});
   }

  ngOnInit() {}

  goToSettings() {
    this.router.navigateByUrl('/settings');
  }
}