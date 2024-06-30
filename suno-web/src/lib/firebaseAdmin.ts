import firebaseAdmin from 'firebase-admin';
import serviceAccount from '@/lib/suno-46ca3-firebase-adminsdk-htaeq-60f400453f.json';

export default class FirebaseAdmin {
  static instance = null as unknown as FirebaseAdmin;
  private FbAdmin = null as unknown as firebaseAdmin.app.App;
  private auth = null as unknown as firebaseAdmin.auth.Auth;
  private db = null as unknown as firebaseAdmin.firestore.Firestore;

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
        });
      } else {
        this.FbAdmin = firebaseAdmin as unknown as firebaseAdmin.app.App;
      }
    }
    this.auth = this.FbAdmin.auth();
    this.db = this.FbAdmin.firestore();
  }

  getAuth() {
    if (!this.auth) {
      this.initFirebase();
    }
    return this.auth;
  }

  getFireStore() {
    if (!this.auth) {
      this.initFirebase();
    }
    return this.db;
  }
}
