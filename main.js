// 1. Classe de abstração (Classe Mãe)
class Veiculo {
    constructor(marca, modelo, ano) {
        if (this.constructor === Veiculo) {
            throw new Error("Veiculo é uma classe abstrata e não pode ser instanciada diretamente.");
        }
        this.marca = marca;
        this.modelo = modelo;
        this.ano = ano;
    }

    exibirInfo() {
        console.log(`${this.marca} ${this.modelo} (${this.ano})`);
    }
}

// 2. Primeira classe herdeira
class Carro extends Veiculo {
    constructor(marca, modelo, ano, portas) {
        super(marca, modelo, ano);
        this.portas = portas;
    }

    exibirInfo() {
        console.log(`Carro: ${this.marca} ${this.modelo} (${this.ano}) - ${this.portas} portas`);
    }
}

// 3. Segunda classe herdeira
class Moto extends Veiculo {
    constructor(marca, modelo, ano, cilindradas) {
        super(marca, modelo, ano);
        this.cilindradas = cilindradas;
    }

    exibirInfo() {
        console.log(`Moto: ${this.marca} ${this.modelo} (${this.ano}) - ${this.cilindradas}cc`);
    }
}

// 4. Pelo menos três instâncias de objetos
const carro1 = new Carro("Toyota", "Corolla", 2023, 4);
const carro2 = new Carro("Honda", "Civic", 2022, 4);
const moto1 = new Moto("Yamaha", "MT-07", 2024, 689);

carro1.exibirInfo();
carro2.exibirInfo();
moto1.exibirInfo();
