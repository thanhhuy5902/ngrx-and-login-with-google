import {Component, OnDestroy, OnInit} from '@angular/core';
import {MatButton} from '@angular/material/button';
import {Store} from '@ngrx/store';
import {CharacterState} from '../../ngrx/state/character.state';
import * as CharacterActions from '../../ngrx/actions/character.actions';
import {Observable, Subscription} from 'rxjs';
import {CharacterModel} from '../../models/character.model';
import {MatProgressSpinnerModule} from '@angular/material/progress-spinner';

import * as AuthActions from '../../ngrx/actions/auth.actions';
import {
  MatCard, MatCardActions,
  MatCardContent,
  MatCardHeader,
  MatCardImage,
  MatCardSubtitle,
  MatCardTitle
} from '@angular/material/card';
import {AsyncPipe} from '@angular/common';
import {Router} from '@angular/router';
import {AuthService} from '../../service/auth/auth.service';
import {AuthState} from '../../ngrx/state/auth.state';

@Component({
  selector: 'app-home',
  imports: [
    MatButton,
    MatCard,
    MatCardHeader,
    MatCardTitle,
    MatCardSubtitle,
    MatCardImage,
    MatCardContent,
    MatCardActions,
    AsyncPipe,
    MatProgressSpinnerModule
  ],
  templateUrl: './home.component.html',
  styleUrl: './home.component.scss'
})
export class HomeComponent implements OnInit, OnDestroy {
  subscriptions: Subscription[] = [];
  characterList$ !: Observable<CharacterModel>
  isLoading$ !: Observable<boolean>;
  currentUser$ !: Observable<any>;
  idToken$ !: Observable<string>;



  constructor(
    private router: Router,
    private authService: AuthService,
    private store: Store<{
    character: CharacterState
      auth: AuthState
  }>
  ) {
    this.isLoading$ = this.store.select("character",'isLoading')
    this.characterList$ = this.store.select('character', 'characterList')
    this.currentUser$ = this.store.select('auth', 'currentUser')
    this.idToken$ = this.store.select('auth', 'idToken')
    this.getCharacter()
  }

  ngOnInit() {
    this.subscriptions.push(
      this.characterList$.subscribe((character: CharacterModel) => {

        console.log(character);
      }),

      this.currentUser$.subscribe((user)=>{
        if (user) {
          console.log(user);
        }
      }),

      this.idToken$.subscribe((idToken:string) => {
        console.log(idToken);
      })
    )

  }

  ngOnDestroy() {
  }

  getCharacter(){
    this.store.dispatch(CharacterActions.getAllCharacters())
  }

  navigateToDetail(id: number){
    this.router.navigate(['/detail',id]).then()
  }

  loginWithGoogle() {
    this.store.dispatch(AuthActions.login())
  }

  logout() {
    this.store.dispatch(AuthActions.logout())
  }

}
