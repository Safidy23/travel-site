function showDestination(name) {
    alert("Vous avez sélectionné : " + name);
}

function submitForm() {
    const name = document.getElementById("name").value;
    const email = document.getElementById("email").value;
    const message = document.getElementById("message").value;

    alert(`Merci ${name}! Nous avons reçu votre message:\n"${message}"\nRéponse sera envoyée à ${email}.`);

    document.getElementById("contactForm").reset();
    return false; // Empêche le rechargement de la page
}