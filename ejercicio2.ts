// Clase abstracta
abstract class Jugador {
    public nickname: string;
    private vida: number;

    constructor(nickname: string) {
        this.nickname = nickname;
        this.vida = 100; 
    }

    public getVida(): number {
        return this.vida;
    }

    protected setVida(nuevaVida: number): void {
        if (nuevaVida < 0) {
            this.vida = 0;
        } else if (nuevaVida > 100) {
            this.vida = 100;
        } else {
            this.vida = nuevaVida;
        }
    }
}

class Mundo1 extends Jugador {
// Método aventura (-30%)
    public aventura(): void {
        let vidaActual = this.getVida();
        let reduccion = vidaActual * 0.30;
        this.setVida(vidaActual - reduccion);

        console.log(`Aventura -> Vida restante: ${this.getVida()}%`);
    }

    // Método acuatico (-50% + 10%)
    public acuatico(): void {
        let vidaActual = this.getVida();

        let reduccion = vidaActual * 0.50;
        let aumento = vidaActual * 0.10;

        this.setVida(vidaActual - reduccion + aumento);

        console.log(`Acuático -> Vida restante: ${this.getVida()}%`);
    }

    // Método endgame (-50%)
    public endgame(): void {
        let vidaActual = this.getVida();
        let reduccion = vidaActual * 0.50;

        this.setVida(vidaActual - reduccion);

        console.log(`Endgame -> Vida restante: ${this.getVida()}%`);
    }
}

const jugador1 = new Mundo1("Anthony");

console.log(`Jugador: ${jugador1.nickname}`);
console.log(`Vida inicial: ${jugador1.getVida()}%`);

jugador1.aventura();
jugador1.acuatico();
jugador1.endgame();