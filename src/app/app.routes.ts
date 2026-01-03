import { Routes } from '@angular/router';

export const routes: Routes = [
  {
    path: '',
    redirectTo: '/tabs/chats',
    pathMatch: 'full',
  },
  {
    path: 'tabs',
    loadComponent: () => import('./tabs/tabs.page').then(m => m.TabsPage),
    children: [
      {
        path: 'chats',
        loadComponent: () => import('./chats/chats.page').then(m => m.ChatsPage),
      },
      {
        path: 'calls',
        loadComponent: () => import('./calls/calls.page').then(m => m.CallsPage),
      },

      {
        path: 'more',
        loadComponent: () => import('./more/more.page').then( m => m.MorePage)
      },

      {
        path: '',
        redirectTo: '/tabs/chats',
        pathMatch: 'full',
      },
    ],
  },
  {
    path: 'chat/:id',
    loadComponent: () => import('./chat/chat.page').then( m => m.ChatPage)
  },
  {
    path: 'settings',
    loadComponent: () => import('./settings/settings.page').then( m => m.SettingsPage)
  },
  
  
];