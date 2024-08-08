import { WhereFilterOp } from 'firebase/firestore';

export type IUnsafeObject<T = unknown> = Record<string, T>;

export enum ECollections {
  PROFILE = 'profiles',
  SUNO_ACCOUNT = 'sunoAccounts',
  PLAYLIST = 'playlists',
  SONGS = 'songs',
}

export interface ICollections {
  [ECollections.PROFILE]: ECollections;
  [ECollections.SUNO_ACCOUNT]: ECollections;
  [ECollections.PLAYLIST]: ECollections;
  [ECollections.SONGS]: ECollections;
}

export interface IWhereQuery {
  field: string;
  operator: WhereFilterOp;
  value: any;
}

export interface IOrderByQuery {
  field: string;
  order: 'asc' | 'desc';
}

export interface IDBQuery {
  where?: IWhereQuery[];
  orderBy?: IOrderByQuery[];
  limit?: number;
}
