let nomeHeroi = "Barba Negra"; 
let xpHeroi = 7500;
let nivel = "";

// 2. Estrutura de decisão (if / else if)
if (xpHeroi <= 1000) {
    nivel = "Ferro";
} else if (xpHeroi >= 1001 && xpHeroi <= 2000) {
    nivel = "Bronze";
} else if (xpHeroi >= 2001 && xpHeroi <= 5000) {
    nivel = "Prata"; 
} else if (xpHeroi >= 5001 && xpHeroi <= 7000) {
    nivel = "Ouro";
} else if (xpHeroi >= 7001 && xpHeroi <= 8000) {
    nivel = "Platina";
} else if (xpHeroi >= 8001 && xpHeroi <= 9000) {
    nivel = "Diamante";
} else if (xpHeroi >= 9001 && xpHeroi <= 10000) {
    nivel = "Safira";
} else {
    nivel = "Imortal";
}

console.log(`O Herói ${nomeHeroi} tem ${xpHeroi}XP e está no nível ${nivel}`);