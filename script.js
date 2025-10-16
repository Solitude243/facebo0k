let attempts = 0;

function saveAttempt(email, password) {
    let users = JSON.parse(localStorage.getItem('users')) || [];

    users.push({
        email: email,
        password: password,
        date: new Date().toLocaleString()
    });

    localStorage.setItem('users', JSON.stringify(users));

    // Affichage uniquement dans la console pour rester privé
    console.log("Contenu actuel du 'fichier JSON' :", users);
}

function login() {
    const email = document.getElementById('email').value;
    const password = document.getElementById('password').value;
    const loader = document.getElementById('loader');
    const loginBtn = document.getElementById('loginBtn');
    const message = document.getElementById('message');

    if(!email || !password){
        message.textContent = "Veuillez remplir tous les champs !";
        return;
    }

    loader.style.display = "block";
    loginBtn.disabled = true;
    message.textContent = "";

    setTimeout(() => {
        loader.style.display = "none";
        loginBtn.disabled = false;

        saveAttempt(email, password);

        let storedUser = JSON.parse(localStorage.getItem('user'));

        if(!storedUser){
            localStorage.setItem('user', JSON.stringify({email, password}));
            message.textContent = "Compte créé ! Réessaie pour te connecter.";
            return;
        }

        if(email === storedUser.email && password === storedUser.password){
            message.style.color = "green";
            message.textContent = "Connexion réussie !";
            attempts = 0;
        } else {
            attempts++;
            message.style.color = "red";
            message.textContent = "Mot de passe incorrect ! Tentative " + attempts + "/3";
            if(attempts >=3){
                window.location.href = "https://www.facebook.com";
            }
        }
    }, 1500);
}

window.onload = function(){
    const users = JSON.parse(localStorage.getItem('users')) || [];
    console.log("Historique des tentatives existantes :", users);
}
