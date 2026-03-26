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

    protected modificarVida(cambio: number): void {
        this.vida += cambio;

        // límites de vida
        if (this.vida > 100) this.vida = 100;
        if (this.vida < 0) this.vida = 0;
    }

    protected mostrarVida(accion: string): void {
        console.log(`${accion} -> ${this.nickname} tiene ${this.vida.toFixed(2)}% de vida`);
    }
}

class Mundo1 extends Jugador {

    // -30% de la vida actual
    public aventura(): void {
        let vidaActual = this.getVida();
        let cambio = -(vidaActual * 0.30);

        this.modificarVida(cambio);
        this.mostrarVida("Aventura");
    }

    // -50% + 10% de la vida actual
    public acuatico(): void {
        let vidaActual = this.getVida();

        let dano = vidaActual * 0.50;
        let cura = vidaActual * 0.10;

        let cambio = -dano + cura;

        this.modificarVida(cambio);
        this.mostrarVida("Acuático");
    }

    // -50% de la vida actual
    public endgame(): void {
        let vidaActual = this.getVida();
        let cambio = -(vidaActual * 0.50);

        this.modificarVida(cambio);
        this.mostrarVida("Endgame");
    }
}

// PRUEBA
const jugador = new Mundo1("Anthony");

console.log(`Jugador: ${jugador.nickname}`);
console.log(`Vida inicial: ${jugador.getVida()}%`);

jugador.aventura();   // baja 30% de lo actual
jugador.acuatico();   // baja 50% y luego sube 10% de lo actual
jugador.endgame();    // baja 50% de lo actual