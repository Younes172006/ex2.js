function lancerDevinette() {
    let nombreSecret = Math.floor(Math.random() * 10) + 1;
    let tentative;
    let score = 0;

    do {
        tentative = Number(prompt("Devinez un nombre entre 1 et 10 :"));
        score++;

        if (tentative < nombreSecret) {
            alert("C'est plus grand !");
        } else if (tentative > nombreSecret) {
            alert("C'est plus petit !");
        } else {
            alert("Bravo ! Trouvé en " + score + " essais.");
        }

    } while (tentative !== nombreSecret);
}