importScripts('https://www.gstatic.com/firebasejs/12.4.0/firebase-app-compat.js');
importScripts('https://www.gstatic.com/firebasejs/12.4.0/firebase-messaging-compat.js');
firebase.initializeApp({apiKey:'AIzaSyDH4Gdhb1ICZ-vne842Gn5Xp-m0ZHOMkgw',authDomain:'academy-fjis.firebaseapp.com',projectId:'academy-fjis',storageBucket:'academy-fjis.firebasestorage.app',messagingSenderId:'176549388983',appId:'1:176549388983:web:e4145fe81c0d1d01b7a332',measurementId:'G-Y10GNJ9LNM'});
const messaging=firebase.messaging();
messaging.onBackgroundMessage(payload=>{const title=payload.notification?.title||payload.data?.title||'FJIS Academy punya update';const options={body:payload.notification?.body||payload.data?.body||'Ada video atau pembaruan baru untukmu.',icon:'/assets/fjis-pwa-icon.svg',badge:'/assets/fjis-pwa-icon.svg',data:{link:payload.fcmOptions?.link||payload.data?.url||payload.data?.link||'/index.html'}};return self.registration.showNotification(title,options)});
self.addEventListener('notificationclick',event=>{event.notification.close();const target=new URL(event.notification.data?.link||'/index.html',self.location.origin).href;event.waitUntil(clients.matchAll({type:'window',includeUncontrolled:true}).then(list=>{for(const client of list){if(client.url===target&&'focus'in client)return client.focus()}return clients.openWindow(target)}))});

