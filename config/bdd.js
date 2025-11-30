import mysql from "mysql2/promise";

const bdd = mysql.createPool({
  host: "localhost",
  user: "root", // à adapter selon votre configuration
  password: "TonNouveauMotDePasse", // à adapter selon votre configuration
  database: "todolist", // à adapter selon votre configuration
  port: 3306
});

bdd.getConnection()
// si la connexion est réussie
    .then(() => 
    console.log("database OK 🟢​"))
    // si la connexion échoue
    .catch(error => console.error("database KO 🔴​", error));

export default bdd;