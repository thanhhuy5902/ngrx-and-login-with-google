import {CharacterModel} from '../../models/character.model';
import {CharacterItemModel} from '../../models/character-item.model';

export interface CharacterState{
  characterList: CharacterModel
  characterDetail: CharacterItemModel
  isLoading: boolean
  error: any
}
