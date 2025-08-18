import {Component, OnInit} from '@angular/core';
import { RouterOutlet } from '@angular/router';
import {Auth, onAuthStateChanged} from '@angular/fire/auth';
import {Store} from '@ngrx/store';
import {AuthState} from './ngrx/state/auth.state';
import * as AuthActions from './ngrx/actions/auth.actions';
import * as ProductActions from './ngrx/actions/product.actions';
import {Observable, Subscription} from 'rxjs';

@Component({
  selector: 'app-root',
  imports: [RouterOutlet],
  templateUrl: './app.component.html',
  styleUrl: './app.component.scss'
})
export class AppComponent implements OnInit {
  title = 'demo-full-ngrx';
  subscriptions: Subscription[] = [];
  idToken$ !: Observable<string>
  idToken: string = '';
  constructor(
    private auth: Auth,
    private store: Store<{
      auth: AuthState
    }>
    ) {

    this.idToken$ = this.store.select('auth','idToken')
    this.auth.onAuthStateChanged(async (auth:any) =>{
      if (auth) {

        let idToken = await auth.getIdToken()
        const user = {
          uid: auth.uid,
          displayName: auth.displayName,
          email: auth.email,
          photoURL: auth.photoURL
        }
        this.store.dispatch(AuthActions.storeCurrentUser({user:user, idToken: idToken}))
        this.store.dispatch(ProductActions.getAllProducts({idToken: this.idToken}));




      } else {
        console.log('No user is signed in.');
      }
    })
  }

  ngOnInit() {
    this.subscriptions.push(
      this.idToken$.subscribe((idToken:string) => {
        if (idToken) {
          console.log('ID Token:', idToken);
          this.idToken = idToken;
        }
      })

    )
  }
}
