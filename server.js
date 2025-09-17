const express = require('express');
const sqlite3 = require('sqlite3').verbose();
const cors = require('cors');

const app = express();
const PORT = 3000;

// Middleware
app.use(cors());
app.use(express.json());

// DB setup (usa archivo para persistencia)
const db = new sqlite3.Database('records.db');

db.serialize(() => {
  db.run("CREATE TABLE IF NOT EXISTS records (id INTEGER PRIMARY KEY AUTOINCREMENT, score INTEGER)");

  db.get("SELECT COUNT(*) AS count FROM records", (err, row) => {
    if (err) {
      console.error(err);
      return;
    }
    if (row.count === 0) {
      db.run("INSERT INTO records (score) VALUES (0)");
    }
  });
});

// Obtener récord actual
app.get('/record', (req, res) => {
  db.get("SELECT MAX(score) as record FROM records", (err, row) => {
    if (err) return res.status(500).json({ error: err.message });
    res.json({ record: row.record || 0 });
  });
});

// Guardar nuevo récord (solo si es mayor)
app.post('/record', (req, res) => {
  const { score } = req.body;
  if (typeof score !== 'number') return res.status(400).json({ error: 'score debe ser número' });

  db.get("SELECT MAX(score) as record FROM records", (err, row) => {
    if (err) return res.status(500).json({ error: err.message });

    if (score > (row.record || 0)) {
      db.run("INSERT INTO records (score) VALUES (?)", [score], function(err) {
        if (err) return res.status(500).json({ error: err.message });
        res.json({ success: true, newRecord: score });
      });
    } else {
      res.json({ success: false, message: 'Score no supera el récord' });
    }
  });
});
// 🔥 Nueva ruta para resetear el récord
app.delete('/record', (req, res) => {
  db.serialize(() => {
    db.run("DELETE FROM records", err => {
      if (err) return res.status(500).json({ error: err.message });

      db.run("INSERT INTO records (score) VALUES (0)", err2 => {
        if (err2) return res.status(500).json({ error: err2.message });

        res.json({ success: true, message: 'Récord reiniciado a 0' });
      });
    });
  });
});


app.listen(PORT, () => {
  console.log(`Servidor iniciado en http://localhost:${PORT}`);
  function startGame() {
  // Animar pantalla de inicio para fade out
  startScreen.classList.add('fade-out');

  // Esperamos la duración de la animación antes de continuar
  setTimeout(() => {
    // Reset del juego
    player.x = canvas.width / 2 - player.size / 2;
    player.y = canvas.height / 2 - player.size / 2;
    enemies = [];
    keys = {};
    gameOver = false;
    score = 0;
    updateScore();

    startScreen.style.display = 'none';
    startScreen.classList.remove('fade-out');
    gameOverScreen.style.display = 'none';

    bgMusic.currentTime = 0;
    bgMusic.volume = 0.3;
    bgMusic.play();

    // Intervalos
    spawnInterval = setInterval(spawnEnemy, 1500);
    scoreInterval = setInterval(() => {
      if (!gameOver) {
        score++;
        updateScore();
      }
    }, 1000);
    difficultyInterval = setInterval(() => {
      enemies.forEach(e => e.speed += 0.2);
    }, 5000);

    animationFrameId = requestAnimationFrame(gameLoop);
  }, 500); // Igual al tiempo de animación CSS
}

});
// Ruta para reiniciar el récord
app.delete('/record', (req, res) => {
  db.serialize(() => {
    db.run("DELETE FROM records", err => {
      if (err) return res.status(500).json({ error: err.message });

      db.run("INSERT INTO records (score) VALUES (0)", err2 => {
        if (err2) return res.status(500).json({ error: err2.message });

        res.json({ success: true, message: 'Récord reiniciado a 0' });
      });
    });
  });
});



