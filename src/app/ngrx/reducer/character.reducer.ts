import {CharacterState} from '../state/character.state';
import {CharacterModel} from '../../models/character.model';
import {createReducer, on} from '@ngrx/store';
import * as CharacterActions from '../actions/character.actions';
import {CharacterItemModel} from '../../models/character-item.model';

export const initialCharacterState: CharacterState ={
  characterList: <CharacterModel>{},
  characterDetail: <CharacterItemModel>{},
  isLoading: false,
  error: null
}

export const characterReducer = createReducer(
  initialCharacterState,

  on(CharacterActions.getAllCharacters, (state,{type}) =>{
    console.log(type);
    return {
      ...state,
      isLoading: true
    };
  }),

  on(CharacterActions.getAllChareactersSuccess, (state, {characterList, type}) =>{
    console.log(type);
    return {
      ...state,
      characterList: characterList,
      isLoading: false
    };
  }),

  on(CharacterActions.getAllCharactersFailure, (state, {error,type}) =>{
    console.log(type);
    return {
      ...state,
      isLoading: false,
      error: error
    };
  }),

  on(CharacterActions.getCharacterById, (state, {type, id}) =>{
    console.log(type);
    return {
      ...state,
      isLoading: true
    }
  }),

  on(CharacterActions.getCharacterByIdSuccess, (state, {character, type}) =>{
    console.log(type);
    return {
      ...state,
      characterDetail: character,
      isLoading: false
    }
  }),

  on(CharacterActions.getCharacterByIdFailure, (state, {error, type}) =>{
    console.log(type);
    return {
      ...state,
      isLoading: false,
      error: error
    }
  })
)
