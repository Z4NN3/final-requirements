import { Component, OnInit } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { IonContent, IonHeader, IonTitle, IonToolbar, IonIcon, IonList, IonItem, IonAvatar, IonLabel, IonNote, IonSearchbar, IonListHeader, IonFabButton, IonFab, IonButton, IonButtons } from '@ionic/angular/standalone';
import { addIcons } from 'ionicons';
import { call, arrowUpCircle, arrowDownCircle, add, keypad } from 'ionicons/icons';

interface CallContact {
  name: string;
  lastCall: string;
  type: 'outgoing' | 'incoming' | 'missed';
  time: string;
  icon: string;
}

@Component({
  selector: 'app-calls',
  templateUrl: './calls.page.html',
  styleUrls: ['./calls.page.scss'],
  standalone: true,
  imports: [IonButtons, IonButton, IonFab, IonFabButton, IonListHeader, IonSearchbar, IonNote, IonLabel, IonAvatar, IonItem, IonList, IonIcon, IonContent, IonHeader, IonTitle, IonToolbar, FormsModule]
})
export class CallsPage implements OnInit {

  allContacts: CallContact[] = [
    { name: 'Suzanne Marie Bartolome', lastCall: 'Mobile', type: 'incoming', time: '', icon: 'call' },
    { name: 'Monica Paula Pacinos', lastCall: 'Mobile', type: 'incoming', time: '', icon: 'call' },
    { name: 'dingdong dantes', lastCall: 'Mobile', type: 'incoming', time: '', icon: 'call' },
    { name: 'Aljur Abrenica', lastCall: 'Mobile', type: 'incoming', time: '', icon: 'call' },
    { name: 'Maris Racal', lastCall: 'Mobile', type: 'incoming', time: '', icon: 'call' },
    { name: 'Coco Martin', lastCall: 'Mobile', type: 'incoming', time: '', icon: 'call' },
    { name: 'Heart Evangelista', lastCall: 'Mobile', type: 'incoming', time: '', icon: 'call' },
  ];

  recentCalls: CallContact[] = [
    { name: 'Aljur Abrenica', lastCall: 'Outgoing Call', type: 'outgoing', time: '10 mins ago', icon: 'arrow-up-circle' },
    { name: 'Suzanne Marie Bartolome', lastCall: 'Missed Call', type: 'missed', time: '10:00 AM', icon: 'arrow-down-circle' },
    { name: 'dingdong dantes', lastCall: 'Incoming Call', type: 'incoming', time: '1:30 PM', icon: 'arrow-down-circle' },
    { name: 'Maris Racal', lastCall: 'Outgoing Call', type: 'outgoing', time: '2 hours ago', icon: 'arrow-up-circle' },
    { name: 'Monica Paula Pacinos', lastCall: 'Incoming Call', type: 'incoming', time: 'Yesterday', icon: 'arrow-down-circle' },
    { name: 'Coco Martin', lastCall: 'Missed Call', type: 'missed', time: 'Tue', icon: 'arrow-down-circle' },
    { name: 'Heart Evangelista', lastCall: 'Outgoing Call', type: 'outgoing', time: 'Mon', icon: 'arrow-up-circle' },
  ];

  filteredContacts: CallContact[] = []; 
  searchTerm: string = ''; 

  constructor() {
    addIcons({add,call,keypad,arrowUpCircle,arrowDownCircle});
  }

  ngOnInit() {
    this.filteredContacts = []; 
  }

  filterContacts(event: any): void {
    const query = event.target.value.toLowerCase();
    this.searchTerm = query;

    if (!query || query.trim() === '') {
      this.filteredContacts = [];
      return;
    }

    this.filteredContacts = this.allContacts.filter(contact => {
      return contact.name.toLowerCase().includes(query);
    });
  }
}