import { Monster } from "./monster.js";
import {CandyStore} from "./candy-store";

console.log("--- Monster Test ---");
let monster = new Monster("Gorgo", 300, ["scaring villagers", "collecting shiny objects"]);
console.log(`Name: ${monster.name}`);
console.log(`Age: ${monster.age}`);
console.log(`Hobbies: ${monster.hobbies.join(", ")}`);

monster.age = 301;
monster.hobbies.push("lazing in the sun");

console.log(monster.name);  // Gorgo
console.log(monster.age);   // 300
console.log(monster.hobbies); // ["scaring villagers", "collecting shiny objects"]

// monster.roar();

let cs = new CandyStore(["Schokorigel", "Schokorigel"]);
cs.add();