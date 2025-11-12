const jsonString = `{
  "usuarios": [
    {"nome": "Carlos", "email": "carlos@email.com"},
    {"nome": "Maria", "email": "maria@email.com"},
    {"nome": "João", "email": "joao@email.com"}
  ]
}`;

const email = JSON.parse(jsonString);

const emails = email.usuarios.map(usuario => usuario.email).join(', ');

console.log(emails);