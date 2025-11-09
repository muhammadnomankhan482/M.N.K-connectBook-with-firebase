import { auth, onAuthStateChanged, signOut } from "./config.js";


window.logout = () => {
    signOut(auth).then(() => {
        window.location.href = "./login.html"
        // Sign-out successful.
    }).catch((error) => {
        // An error happened.
    });
}



function checkUser() {
    onAuthStateChanged(auth, (user) => {
        if (user) {
            // User is signed in, see docs for a list of available properties
            // https://firebase.google.com/docs/reference/js/auth.user
            const uid = user.uid;
            // ...
        } else {
            // User is signed out
            window.location.href = "./login.html";
            // ...
        }
    });

};
checkUser();

// user information on profile button click
document.getElementById("btnProfile").addEventListener("click", () => {
    onAuthStateChanged(auth, (user) => {
        if (user) {
            Swal.fire({
                position: "top-end",
                icon: "info",
                title: `<p>${user.firstName} ${user.lastName}</p>
                        <p>Email: ${user.email}</p >
                     <p>User ID: ${user.uid}</p>
                     <img src="${user.photoURL || 'default.jpg'}" width="100"`,
                showConfirmButton: false,
                timer: 2000
            });
            ;
        } else {
            alert("No user is logged in!");
        }
    });
});

// toggle work
(function () {
    const sidebar = document.getElementById('sidebar');
    const btnToggle = document.getElementById('btnSidebarToggle');
    const btnDark = document.getElementById('btnDark');
    const htmlEl = document.documentElement;

    // Mobile sidebar toggle
    btnToggle.addEventListener('click', () => {
        if (sidebar.style.transform === 'translateX(0px)' || sidebar.classList.contains('-translate-x-full')) {
            sidebar.style.transform = 'translateX(0)';
        } else {
            sidebar.style.transform = 'translateX(-100%)';
        }
        // toggle class to animate in Tailwind (works across sizes)
        sidebar.classList.toggle('-translate-x-full');
    });

    // Initialize sidebar hidden on small screens
    function initSidebar() {
        if (window.innerWidth < 768) {
            sidebar.classList.add('-translate-x-full');
        } else {
            sidebar.classList.remove('-translate-x-full');
            sidebar.style.transform = '';
        }
    }
    initSidebar();
    window.addEventListener('resize', initSidebar);

    // Dark mode toggle (persist in localStorage)
    function setDark(enabled) {
        if (enabled) {
            htmlEl.classList.add('dark');
            localStorage.setItem('cb_dark', '1');
            btnDark.setAttribute('aria-pressed', 'true');
        } else {
            htmlEl.classList.remove('dark');
            localStorage.removeItem('cb_dark');
            btnDark.setAttribute('aria-pressed', 'false');
        }
    }

    // load preference
    const pref = localStorage.getItem('cb_dark');
    if (pref === '1') setDark(true);

    btnDark.addEventListener('click', () => {
        setDark(!htmlEl.classList.contains('dark'));
    });

})();