const sqlite3 = require("sqlite3").verbose();

const banco = new sqlite3.Database("./database.sqlite");

banco.serialize(() => {
  banco.run(`
    CREATE TABLE IF NOT EXISTS usuario (
      email TEXT PRIMARY KEY,
      sexo TEXT,
      nome TEXT,
      sobrenome TEXT,
      data_nascimento TEXT,
      celular TEXT
    )
  `);
});
function existeUsuarioPorEmail(email) {
  return new Promise((resolve, reject) => {
    banco.get(
      `SELECT email FROM usuario WHERE email = ?`,
      [email],
      (err, row) => (err ? reject(err) : resolve(!!row))
    );
  });
}

function inserir(user) {
  return new Promise((resolve, reject) => {
    banco.run(
      `INSERT INTO usuario (email, sexo, nome, sobrenome, data_nascimento, celular)
       VALUES (?, ?, ?, ?, ?, ?)`,
      [
        user.email,
        user.sexo,
        user.nome,
        user.sobrenome,
        user.data_nascimento,
        user.celular,
      ],
      (err) => (err ? reject(err) : resolve())
    );
  });
}

function atualizar(user) {
  return new Promise((resolve, reject) => {
    banco.run(
      `UPDATE usuario SET
        sexo = ?,
        nome = ?,
        sobrenome = ?,
        data_nascimento = ?,
        celular = ?
      WHERE email = ?`,
      [
        user.sexo,
        user.nome,
        user.sobrenome,
        user.data_nascimento,
        user.celular,
        user.email,
      ],
      (err) => (err ? reject(err) : resolve())
    );
  });
}

async function inserirOuAtualizar(user) {
  const existe = await existeUsuarioPorEmail(user.email);
  if (existe) {
    await atualizar(user);
    return { action: "updated" };
  }
  await inserir(user);
  return { action: "inserted" };
}

module.exports = { banco, inserirOuAtualizar };