const express = require('express');
const app = express();
const port = process.env.PORT || 8888;

app.get('/', (req, res) => {
  res.send(`Hola 👋 App de muestra corriendo en el puerto ${port}`);
});

app.listen(port, () => {
  console.log(`Servidor escuchando en http://0.0.0.0:${port}`);
});
