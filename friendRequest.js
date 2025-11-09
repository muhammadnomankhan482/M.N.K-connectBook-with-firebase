import { auth, collection, db, doc, getDoc, onAuthStateChanged, query, where } from "./config.js";


function checkUser() {
    onAuthStateChanged(auth, (user) => {
        if (user) {
            // User is signed in, see docs for a list of available properties
            // https://firebase.google.com/docs/reference/js/auth.user
            const uid = user.uid;
            getFriendRequests(uid);
            // ...
        } else {
            // User is signed out
            window.location.href = "./login.html";
            // ...
        }
    });
};


async function getFriendRequests(currentUserId) {

    const docRef = doc(db, "users", currentUserId);
    const docSnap = await getDoc(docRef);
    let currentUserData = null

    if (docSnap.exists()) {
        currentUserData = docSnap.data()
    } else {
        // docSnap.data() will be undefined in this case
        console.log("No such document!");
    }

    const { friendRequest } = currentUserData
    console.log(friendRequest)
    // const usersRef = collection(db, "users" , currentUserId , "friendRequest");
    // const q = query(usersRef, where('userId', 'in', [friendRequest || []]));
}

window.logout = () => {
    signOut(auth).then(() => {
        window.location.href = "./login.html"
        // Sign-out successful.
    }).catch((error) => {
        // An error happened.
    });
}
checkUser();