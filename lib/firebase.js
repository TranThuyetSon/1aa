import { initializeApp } from "firebase/app"
import { getAuth } from "firebase/auth"
import { getFirestore } from "firebase/firestore"

const firebaseConfig = {
  apiKey: "AIzaSyBEFRMiJFhH4p6YwiHo-RwMgwO7EzuykMI",
  authDomain: "ejkcj-9af49.firebaseapp.com",
  projectId: "ejkcj-9af49",
  storageBucket: "ejkcj-9af49.firebasestorage.app",
  messagingSenderId: "660209854416",
  appId: "1:660209854416:web:4cfa95ef2dd543429a7bd5"
}

const app = initializeApp(firebaseConfig)

export const auth = getAuth(app)
export const db = getFirestore(app)