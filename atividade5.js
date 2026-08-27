// Victoria De Moraes Villanes N29 

class Aluno {
    constructor(nome, matricula, nota1, nota2, nota3) {
        this.nome = nome;
        this.matricula = matricula;
        this.nota1 = nota1;
        this.nota2 = nota2;
        this.nota3 = nota3;
    }

    calcularMedia() {
        return (this.nota1 + this.nota2 + this.nota3) / 3;
    }

    verificarSituacao() {
        const media = this.calcularMedia();
        if (media >= 7) {
            return "Aprovado";
        } else if (media >= 5 && media < 6.9) {
            return "Recuperação";
        } else {
            return "Reprovado";
        }
    }

    Apresentar() {
        console.log(`Aluno: ${this.nome}, Matrícula: ${this.matricula}, Média: ${this.calcularMedia().toFixed(2)}, Situação: ${this.verificarSituacao()}`);
    }
}

var aluno1 = new Aluno("Lucas", "12345", 8, 7, 9);
var aluno2 = new Aluno("Ana", "272829", 6, 5, 7);
var aluno3 = new Aluno("Pedro", "030110", 4, 3, 5);
var aluno4 = new Aluno("Paula", "91276", 9, 8, 10);
var aluno5 = new Aluno("Marcos", "47485", 5, 6, 4);

var alunos = [aluno1, aluno2, aluno3, aluno4, aluno5];

alunos.forEach(function(aluno) {
    aluno.Apresentar();
});