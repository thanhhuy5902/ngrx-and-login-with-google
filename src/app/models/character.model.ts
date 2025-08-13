import {CharacterItemModel} from './character-item.model';

export interface CharacterModel{
  items: CharacterItemModel[];
  meta:object;
  links: object;
}
