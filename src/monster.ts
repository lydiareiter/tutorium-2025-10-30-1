export class Monster {
    private _name: string;
    private _age: number;
    private _hobbies: string[];


    constructor(name: string, age: number, hobbies: string[]) {
        this._name = name;
        this._age = age;
        this._hobbies = hobbies;
    }

    // roar() {
    //      console.log(`${this._name} says: Roarrr!`);
    // }
    //


    get name(): string {
        return this._name;
    }

    get age(): number {
        return this._age;
    }


    set age(value: number) {
        this._age = value;
    }

    get hobbies(): string[] {
        return this._hobbies;
    }


    set hobbies(value: string[]) {
        this._hobbies = value;
    }
}


// { name: "Gorgo", age: 300, hobbies: ["scaring villagers", "collecting shiny objects"] }