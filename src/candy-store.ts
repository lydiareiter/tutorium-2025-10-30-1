export class CandyStore {
    private Candy: string[];
    private location: string;


    constructor(Candy: string[]) {
        this.Candy = ["Schokorigel", "Schokorigel"];
    }

    add () {
        this.Candy.push("Gummibärchen");
    }


}