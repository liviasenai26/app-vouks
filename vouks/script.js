function logar() {
    const email = document.getElementById('email').value;
    const senha = document.getElementById('senha').value;

    if(email === "" || senha === "") {
        alert("Preencha todos os campos!");
    } else {
        alert("Login feito com sucesso! Bem-vindo à Vouks");
        // Aqui você pode redirecionar para a página principal
        // window.location.href = "home.html";
    }
}