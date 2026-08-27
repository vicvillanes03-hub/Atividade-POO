// Victoria De Moraes Villanes N29 

class Livro {
    constructor(titulo, autor, ano, disponivel) {
        this.titulo = titulo;
        this.autor = autor;
        this.ano = ano;
        this.disponivel = disponivel;
    }

    apresentar() {
        console.log(`Título: ${this.titulo}, Autor: ${this.autor}, Ano: ${this.ano}, Disponível: ${this.disponivel}`);
    }

    emprestar() {
        if (this.disponivel) {
            this.disponivel = false;
            console.log(`O livro "${this.titulo}" foi emprestado.`);
        } else {
            console.log(`O livro "${this.titulo}" não está disponível para empréstimo.`);
        }
    }

    devolver() {
        if (!this.disponivel) {
            this.disponivel = true;
            console.log(`O livro "${this.titulo}" foi devolvido.`);
        } else {
            console.log(`O livro "${this.titulo}" já está disponível.`);
        }
    }
}

var livro1 = new Livro("O Senhor dos Anéis", "J.R.R. Tolkien", 1954, true);
var livro2 = new Livro("Star Wars: A Vingança dos Sith", "Matthew Stover", 2005, true);
var livro3 = new Livro("O Pequeno Príncipe", "Antoine de Saint-Exupéry", 1943, true);

var livros = [livro1, livro2, livro3];

livros.forEach(function(livro) {
    livro.apresentar();
});

livro2.emprestar();

livro2.emprestar();

livro2.devolver();

livro2.emprestar();
