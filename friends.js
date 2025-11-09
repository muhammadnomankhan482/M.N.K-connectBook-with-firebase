import { arrayUnion, auth, collection, db, doc, getDocs, onAuthStateChanged, query, setDoc, signOut, where } from "./config.js";


window.logout = () => {
    signOut(auth).then(() => {
        // Sign-out successful.
        window.location.href = "./login.html";
    }).catch((error) => {
        // An error happened.
    });
}


async function getUsers(currentUserId) {
    const usersContainer = document.getElementById("friendsList");
    usersContainer.innerHTML = "";
    console.log(usersContainer)
    const q = query(collection(db, "users"), where("userId", "!=", currentUserId));

    const querySnapshot = await getDocs(q);
    querySnapshot.forEach((doc) => {
        const user = doc.data();
        const { firstName, lastName, email } = user || {}
        usersContainer.innerHTML += `
    <div
                        class="flex items-center justify-between bg-white dark:bg-gray-800 p-4 rounded-xl shadow hover:shadow-md transition">
                        <div class="flex items-center gap-4">
                            <img src="https://i.pravatar.cc/100?img=11" alt="Ali Khan"
                                class="h-14 w-14 rounded-full object-cover">
                            <div>
                                <h3 class="text-lg font-semibold">${firstName} ${lastName}</h3>
                                <p class="text-sm text-gray-500 dark:text-gray-400">${email}</p>
                            </div>
                        </div>
                        <div class="flex gap-2">
                            <button onClick ="addFriend('${currentUserId}','${doc.id}')"
                                class="px-4 py-1.5 bg-blue-600 hover:bg-blue-700 text-white text-sm font-medium rounded-lg transition">
                                Add Friend
                            </button>
                            <button
                                class="px-4 py-1.5 bg-gray-200 dark:bg-gray-700 hover:bg-gray-600 text-gray-800 dark:text-gray-100 text-sm font-medium rounded-lg transition">
                                Cancel Request
                            </button>
                        </div>
                    </div>`
        // doc.data() is never undefined for query doc snapshots
        console.log(doc.id, " => ", doc.data());
    });
}

window.addFriend = async (currentUserId, friendRequest) => {
    console.log(currentUserId, friendRequest)

    // Add a new document in collection "cities"
    const cityRef = doc(db, 'users', friendRequest);
    setDoc(cityRef, { friendRequest: arrayUnion(currentUserId) }, { merge: true });
}

function checkUser() {
    onAuthStateChanged(auth, (user) => {
        if (user) {
            // User is signed in, see docs for a list of available properties
            // https://firebase.google.com/docs/reference/js/auth.user
            const uid = user.uid;
            getUsers(uid);
            // ...
        } else {
            // User is signed out
            window.location.href = "./login.html";
            // ...
        }
    });
};

checkUser();

