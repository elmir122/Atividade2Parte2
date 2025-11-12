const usuario = {
  nome: "Ana Silva",
  idade: 30,
  habilidades: ["JavaScript", "React", "Node.js"],
  ativo: true
};

const stringJSON = JSON.stringify(usuario);
 
const recuperar = JSON.parse(stringJSON);