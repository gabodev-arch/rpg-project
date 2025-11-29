console.log("hello world!")

interface CharacterSheetData {
    name: string;
    characterClass: string;
    hitPoints: number;
    armorClass: number;
}

class CharacterSheet {
    name: string;
    characterClass: string;
    hitPoints: number;
    armorClass: number;

    constructor(data: CharacterSheetData){
        this.name = data.name;
        this.characterClass = data.characterClass;
        this.hitPoints = data.hitPoints;
        this.armorClass = data.armorClass;
    }
    
    returnCharacterSheet() {
        return `Nome: ${this.name}\nClasse: ${this.characterClass}\nHP: ${this.hitPoints}\nClasse de Armadura: ${this.armorClass}`;
    }
}

const newCharacter = new CharacterSheet({
    name: "Arthas",
    characterClass: "Paladino",
    hitPoints: 40,
    armorClass: 20,
})

console.log(newCharacter.returnCharacterSheet());
