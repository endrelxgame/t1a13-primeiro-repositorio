
class Pessoa {
    constructor(nome, email) {
        this.nome = nome;
        this.email = email;

    }
    apresentar () {
        return `Ola meu nome é ${this.nome} e meu email é ${this.email}`;

    }   
}
let pessoaExemplo = new Pessoa("Aurora", "aurora@gmail.com");

console.log(pessoaExemplo.apresentar());