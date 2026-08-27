// Victoria De Moraes Villanes N29 

class Veiculo {
    constructor(marca, modelo, ano, velocidade) {
        this.marca = marca;
        this.modelo = modelo;
        this.ano = ano;
        this.velocidade = velocidade;
    }

    acelerar() {
        this.velocidade += 10;
        console.log(`O veículo ${this.modelo} acelerou. Velocidade atual: ${this.velocidade} km/h`);
    }

    frear() {
        if (this.velocidade >= 10) {
            this.velocidade -= 10;
            console.log(`O veículo ${this.modelo} freou. Velocidade atual: ${this.velocidade} km/h`);
        } else {
            console.log(`O veículo ${this.modelo} já está parado.`);
        }
    }

    alterarVelocidade(valor) {
        this.velocidade = valor;
        console.log(`A velocidade do veículo ${this.modelo} foi alterada para ${this.velocidade} km/h`);
    }

    mostrarDados() {
        console.log(`Marca: ${this.marca}, Modelo: ${this.modelo}, Ano: ${this.ano}, Velocidade: ${this.velocidade} km/h`);
    }
}

var carro1 = new Veiculo("Toyota", "Corolla", 2020, 0);
var carro2 = new Veiculo("Honda", "Civic", 2019, 0);
var carro3 = new Veiculo("Ford", "Mustang", 2021, 0);

carro1.acelerar();
carro1.acelerar();
carro1.acelerar();
carro1.acelerar();
carro1.acelerar();
carro1.acelerar();

carro1.frear();
carro1.frear();

carro1.mostrarDados();

carro1.alterarVelocidade(100);
carro1.mostrarDados();