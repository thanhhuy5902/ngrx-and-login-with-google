import {Component, OnDestroy, OnInit} from '@angular/core';
import {MatButton} from '@angular/material/button';
import {Store} from '@ngrx/store';
import {CharacterState} from '../../ngrx/state/character.state';
import * as CharacterActions from '../../ngrx/actions/character.actions';
import {Observable, Subscription} from 'rxjs';
import {CharacterModel} from '../../models/character.model';
import {MatProgressSpinnerModule} from '@angular/material/progress-spinner';
import {FormGroup, FormControl, ReactiveFormsModule} from '@angular/forms';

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
import {ProductsService} from '../../service/products/products.service';
import {ProductModel} from '../../models/product.model';
import {ProductState} from '../../ngrx/state/product.state';
import * as ProductActions from '../../ngrx/actions/product.actions';
import {MatFormFieldModule} from '@angular/material/form-field';
import {MatInput} from '@angular/material/input';
import {idToken} from '@angular/fire/auth';

@Component({
  selector: 'app-home',
  imports: [
    ReactiveFormsModule,
    MatProgressSpinnerModule,
    MatFormFieldModule,
    MatInput,
    MatButton,
    AsyncPipe,
    MatCardHeader,
    MatCard,
    MatCardTitle,
    MatCardSubtitle,
    MatCardImage,
    MatCardContent,
    MatCardActions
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
  productsList$ !: Observable<ProductModel[]>;
  idToken: string = '';



  constructor(
    private router: Router,
    private authService: AuthService,
    private productService: ProductsService,
    private store: Store<{
    character: CharacterState
      auth: AuthState,
    product: ProductState
  }>
  ) {
    // this.isLoading$ = this.store.select("character",'isLoading')
    // this.characterList$ = this.store.select('character', 'characterList')
    // this.currentUser$ = this.store.select('auth', 'currentUser')
    this.idToken$ = this.store.select('auth', 'idToken')
    // this.getCharacter()
    this.productsList$ = this.store.select('product', 'productList');





  }

  productForm = new FormGroup({
    id: new FormControl(''),
    name: new FormControl(''),
    price: new FormControl(0),
    description: new FormControl(''),
    image: new FormControl('')
  });

  addProduct(){
    if (this.productForm.valid) {
      const newProduct: ProductModel = {
        id: this.productForm.value.id || '',
        name: this.productForm.value.name || '',
        price: this.productForm.value.price || 0,
        description: this.productForm.value.description || '',
        image: this.productForm.value.image || ''
      };
      console.log(newProduct);
      this.store.dispatch(ProductActions.createProduct({product: newProduct}));
      this.productForm.reset();
    }else {
      console.error('Form is invalid');
    }
  }





  ngOnInit() {
    this.subscriptions.push(
      // this.characterList$.subscribe((character: CharacterModel) => {
      //
      //   console.log(character);
      // }),
      //
      // this.currentUser$.subscribe((user)=>{
      //   if (user) {
      //     console.log(user);
      //   }
      // }),
      //
      this.idToken$.subscribe((idToken:string) => {
        if (idToken) {
          this.idToken = idToken
        }
      }),

      this.productsList$.subscribe((products: ProductModel[]) => {
        if (products.length > 0) {
          console.log(products);
        } else {
          console.log('No products found');
        }
      })
    )
    if(this.idToken !== ''){
    }

  }

  ngOnDestroy() {
    this.subscriptions.forEach(subscription => subscription.unsubscribe());
    // this.store.dispatch(CharacterActions.resetCharacterList());
    // this.store.dispatch(ProductActions.resetProductList());
  }

  getCharacter(){
    this.store.dispatch(CharacterActions.getAllCharacters())
  }

  navigateToDetail(id: string){
    this.router.navigate(['/detail',id]).then()
  }

  loginWithGoogle() {
    this.store.dispatch(AuthActions.login())
  }

  logout() {
    this.store.dispatch(AuthActions.logout())
  }

}
