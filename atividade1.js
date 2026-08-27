// Victoria De Moraes Villanes N29 

class Funcionario {
    constructor(nome, cargo, salario) {
        this.nome = nome;
        this.cargo = cargo;
        this.salario = salario;
    }

    apresentar() {
        console.log(`Nome: ${this.nome}, Cargo: ${this.cargo}, Salário: ${this.salario}`);
    }

    aumentarSalario(percentual) {
        this.salario += this.salario * (percentual / 100);
    }

}

var pessoa1 = new Funcionario("Rafael", "Engenheiro", 5000);
var pessoa2 = new Funcionario("Carla", "Arquiteto", 4000);
var pessoa3 = new Funcionario("Lucas", "Administrador", 2000);

pessoa1.aumentarSalario(10);
pessoa2.aumentarSalario(10);
pessoa3.aumentarSalario(10);

pessoa1.apresentar();
pessoa2.apresentar();
pessoa3.apresentar();