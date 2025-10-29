class Person {
    
    _life = 1;
    maxLife = 1;
    attack = 0;
    defense = 0;
    
    constructor(name) {
        this.name = name;
    }

    get life() {
        return this._life;
    }
    set life(newLife) {
        this._life = newLife < 0 ? 0 : newLife;
    }
}

class country1 extends Person {
    constructor(name){
        super(name);
        this.life = 120;
        this.attack = 35;
        this.defense = 15;
        this.maxLife = this.life;
    }
}

class country2 extends Person {
    constructor(name){
        super(name);
        this.life = 90;
        this.attack = 20;
        this.defense = 25;
        this.maxLife = this.life;
    }
}

class Ukraine extends Person {
    constructor(){
        super('Ukraine');
        this.life = 85;
        this.attack = 10;
        this.defense = 35;
        this.maxLife = this.life;
    }
}

class Russia extends Person{
    constructor() {
        super('Russia');
        this.life = 100;
        this.attack = 38;
        this.defense = 8;
        this.maxLife = this.life;
    }
}

class Stage {
    constructor (fighter1, fighter2, fighter1El, fighter2El, logObject) {
    this.fighter1 = fighter1;
    this.fighter2 = fighter2;
    this.fighter1El = fighter1El;
    this.fighter2El = fighter2El;
    this.log = logObject;
    }
    start() {
        this.update();

        this.fighter1El.querySelector('.attackButton').addEventListener('click', () => this.doAttack(this.fighter1, this.fighter2))
        this.fighter2El.querySelector('.attackButton').addEventListener('click', () => this.doAttack(this.fighter2, this.fighter1))
    }

    update() {
        //Fighter 1
        this.fighter1El.querySelector('.name').innerHTML = `${this.fighter1.name} - ${this.fighter1.life.toFixed(1)} HP`;
        let Pct1 = (this.fighter1.life / this.fighter1.maxLife)* 100;
        this.fighter1El.querySelector('.bar').style.width = `${Pct1}%`

        //Fighter 2
        this.fighter2El.querySelector('.name').innerHTML = `${this.fighter2.name} - ${this.fighter2.life.toFixed(1)} HP`;
        let Pct2 = (this.fighter2.life / this.fighter2.maxLife)* 100;
        this.fighter2El.querySelector('.bar').style.width = `${Pct2}%`
    }

    doAttack(attacking, attacked) {
    // Verifica se alguém está morto antes do ataque
    if (attacking.life <= 0) {
        this.log.addMessage(`${attacking.name} está destruido, não pode lutar mais!`);
        return;
    }

    if (attacked.life <= 0) {
        this.log.addMessage(`${attacked.name} foi destruido, não sobrevivel ninguém!`);
        return;
    }

    // Fatores aleatórios de ataque e defesa
    let attackFactor = (Math.random() * 2).toFixed(2);
    let defenseFactor = (Math.random() * 2).toFixed(2);

    let actualAttack = attacking.attack * attackFactor;
    let actualDefense = attacked.defense * defenseFactor;

    // Verifica quem levou dano
    if (actualAttack > actualDefense) {
        attacked.life -= actualAttack;
        this.log.addMessage(`${attacking.name} causou ${actualAttack.toFixed(2)} de dano em ${attacked.name}`);
        
        // Caso o inimigo morra após o ataque
        if (attacked.life <= 0) {
            attacked.life = 0; // Evita valor negativo
            this.log.addMessage(`${attacked.name} foi morto e está fora de combate!`);
        }
    } else {
        this.log.addMessage(`${attacked.name} conseguiu se defender!`);
    }

    this.update(); // Atualiza o estado do jogo/interface
}


}
class Log {
    list = [];

    constructor(listEl) {
        this.listEl = listEl;
    }

    addMessage(msg) {
        this.list.push(msg);
        this.render();
    }

    render() {
        this.listEl.innerHTML = '';

        for (let i in this.list) {
            this.listEl.innerHTML += `<li>${this.list[i]}</li>`;
        }
    }
}

