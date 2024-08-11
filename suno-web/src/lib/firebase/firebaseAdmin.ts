import firebaseAdmin from 'firebase-admin';
import serviceAccount from './suno-firebase-adminsdk.json';
import { ECollections, ICollections } from '@/shared/types';

export class FirebaseAdmin {
  static instance = null as unknown as FirebaseAdmin;
  private FbAdmin = null as unknown as firebaseAdmin.app.App;
  private auth = null as unknown as firebaseAdmin.auth.Auth;
  private db = null as unknown as firebaseAdmin.firestore.Firestore;
  private storage = null as unknown as firebaseAdmin.storage.Storage;

  collections: ICollections = {
    [ECollections.PROFILE]: ECollections.PROFILE,
    [ECollections.SUNO_ACCOUNT]: ECollections.SUNO_ACCOUNT,
    [ECollections.PLAYLIST]: ECollections.PLAYLIST,
    [ECollections.SONGS]: ECollections.SONGS,
  } as ICollections;

  static init() {
    if (this.instance && this.instance?.FbAdmin) {
      return this.instance;
    } else {
      this.instance = new FirebaseAdmin();
      this.instance.initFirebase();
    }
    return this.instance;
  }

  private initFirebase() {
    if (!this.FbAdmin) {
      if (!firebaseAdmin.apps.length) {
        this.FbAdmin = firebaseAdmin.initializeApp({
          credential: firebaseAdmin.credential.cert(
            serviceAccount as firebaseAdmin.ServiceAccount,
          ),
          storageBucket: 'suno-46ca3.appspot.com',
        });
        this.FbAdmin.firestore().settings({
          ignoreUndefinedProperties: true,
        });
      } else {
        this.FbAdmin = firebaseAdmin as unknown as firebaseAdmin.app.App;
      }
    }
    this.auth = this.FbAdmin.auth();
    this.db = this.FbAdmin.firestore();
    this.storage = this.FbAdmin.storage();
  }

  getAuth() {
    if (!this.auth) {
      this.initFirebase();
    }
    return this.auth;
  }

  getFireStore() {
    if (!this.db) {
      this.initFirebase();
    }
    return this.db;
  }

  getStorage(): firebaseAdmin.storage.Storage {
    if (!this.storage) {
      this.initFirebase();
    }
    return this.storage;
  }
}
