import { Component, OnInit } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { ActivatedRoute } from '@angular/router';
import { IonContent, IonHeader, IonTitle, IonToolbar, IonButtons, IonBackButton, IonIcon, IonButton, IonInput, IonFooter } from '@ionic/angular/standalone';
import { addIcons } from 'ionicons';
import { videocam, ellipsisVertical, send, addCircleOutline, cameraOutline, happyOutline } from 'ionicons/icons';
interface ChatMessage {
  sender: 'me' | 'other';
  content: string;
  timestamp: string;
}

@Component({
  selector: 'app-chat',
  templateUrl: './chat.page.html',
  styleUrls: ['./chat.page.scss'],
  standalone: true,
  imports: [IonFooter, IonInput, IonButton, IonIcon, IonBackButton, IonButtons, IonContent, IonHeader, IonTitle, IonToolbar, FormsModule]
})
export class ChatPage implements OnInit {

  contactName: string = '';
  messages: ChatMessage[] = [];

  newMessageReply: string = '';

  private chatData: { [key: string]: { name: string, history: ChatMessage[] } } = {
    'suzanne': {
      name: 'Suzanne Marie Bartolome',
      history: [
        { sender: 'me', content: 'Hi, pwede manligaw?', timestamp: '7:58 PM' },
        { sender: 'other', content: 'Luh. Study first!', timestamp: '8:05 PM' },
        { sender: 'me', content: 'Awts gege', timestamp: '8:15 PM'},
      ]
    },
    'monica': {
      name: 'Monica Paula Pacinos',
      history: [
        { sender: 'other', content: 'Beh baka gusto mo graham balls', timestamp: 'TUE AT 10:23 AM' },
        { sender: 'me', content: 'HM?', timestamp: 'TUE AT 11:02 AM' },
        { sender: 'other', content: 'Di te, gawa sya ng BSIT', timestamp: 'TUE AT 11:03 AM'},
      ]
    },
    'aldrin': {
      name: 'Aldrin Tadeo',
      history: [
        { sender: 'me', content: 'Boss ano ulam?', timestamp: 'MON AT 6:34 PM' },
        { sender: 'other', content: 'kinilaw na potchi', timestamp: 'MON AT 6:47 PM' },
        { sender: 'other', content: 'kinilaw na pusit*', timestamp: 'MON AT 6:47 PM' },
      ]
    }
  };

  constructor(private route: ActivatedRoute) { 
    addIcons({videocam,ellipsisVertical,addCircleOutline,cameraOutline,happyOutline,send});
  }

  ngOnInit() {
    const contactId = this.route.snapshot.paramMap.get('id') || '';
    const contactInfo = this.chatData[contactId];

    if (contactInfo) {
      this.contactName = contactInfo.name;
      this.messages = contactInfo.history;
    } else {
      this.contactName = 'Contact Not Found';
      this.messages = [{ sender: 'other', content: 'Error: Cannot load chat history.', timestamp: 'N/A' }];
    }
  }

  sendMessage(): void {
    const content = this.newMessageReply.trim();
    if (content.length > 0) {
      const newMessage: ChatMessage = {
        sender: 'me',
        content: content,
        timestamp: new Date().toLocaleTimeString('en-PH', { hour: '2-digit', minute: '2-digit' })
      };

      this.messages.push(newMessage);
      this.newMessageReply = '';
    }
  }
}
