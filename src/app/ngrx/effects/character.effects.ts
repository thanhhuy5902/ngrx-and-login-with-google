import {Actions, createEffect, ofType} from '@ngrx/effects';
import {inject} from '@angular/core';
import {CharacterService} from '../../service/character/character.service';
import * as CharacterActions from '../actions/character.actions';
import {catchError, map, of, switchMap} from 'rxjs';

export const characterEffects = createEffect(
  (actions$ = inject(Actions), characterService = inject(CharacterService)) =>
  {
    return actions$.pipe(
      ofType(CharacterActions.getAllCharacters),
      switchMap(() =>
        characterService.getAllCharacters().pipe(
          map((character) => CharacterActions.getAllChareactersSuccess({characterList: character})),
          catchError((error: {error: any})=>
            of(CharacterActions.getAllCharactersFailure({error:error}))
           )
        )
      )
    )
},
  {functional: true}
)

export const characterByIdEffects = createEffect(
  (actions$ = inject(Actions), characterService = inject(CharacterService)) =>{
    return actions$.pipe(
      ofType(CharacterActions.getCharacterById),
      switchMap((action) =>
      characterService.getCharacterById(action.id).pipe(
        map((character) =>
          CharacterActions.getCharacterByIdSuccess({character:character})),
        catchError((error: {error: any})=>
        of(CharacterActions.getCharacterByIdFailure({error:error}))
      )
      )
    )
    )
  },
  {functional: true}
)
