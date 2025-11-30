import express from "express";
import "./config/bdd.js"; // initialisation MySQL
import tasksRoute from './route/tasksRoute.js';
import cors from 'cors';

const app = express();
const PORT = 3000;

app.use(express.json()); // Pour lire le JSON du corps des requêtes
app.use(cors());
app.use('/tasks', tasksRoute)

// Lancer le serveur
app.listen(PORT, () => {
  console.log(`🚀 Serveur lancé sur le port ${PORT}`);
});