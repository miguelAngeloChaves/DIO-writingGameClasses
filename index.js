class hero{
    constructor(heroName , heroAge , heroType){
        this.heroName = heroName;
        this.heroAge = heroAge;
        this.heroType = heroType.toLowerCase();
    }
    
    heroHit(){
        let hit = ""
        switch (this.heroType) {
            case "mago":
                hit = "magia";
                break;
            case "guerreiro":
                hit = "espada";
                break;
            case "monge":
                hit = "artes marciais";
                break;
            case "ninja":
                hit = "shuriken";
                break;
            default:
                hit = "um ataque desconhecido"; // Tratamento seguro para tipos inválidos
        }
        console.log(`o ${this.heroType} atacou usando ${hit}`)
    }
}

// 🧪 Criando um herói para cada "Case" do Switch
let heroiMago = new hero("Gandalf", 150, "MaGo");
let heroiGuerreiro = new hero("Aragorn", 35, "GUERREIRO");
let heroiMonge = new hero("Aang", 12, "monge");
let heroiNinja = new hero("Naruto", 17, "NiNjA");
let heroiSecreto = new hero("Bruce Wayne", 40, "Batman"); 

// 🔥 Executando o método de ataque para cada um deles
heroiMago.heroHit();       
heroiGuerreiro.heroHit();  
heroiMonge.heroHit();      
heroiNinja.heroHit();      
heroiSecreto.heroHit();    