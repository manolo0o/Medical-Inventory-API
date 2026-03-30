import express from 'express';
import inventoryRoutes from './routes/inventoryRouter.js';
import dotenv from 'dotenv';

dotenv.config();

const app = express();
app.use(express.json());

// Delegamos todas las rutas de inventario a su respectivo archivo
app.use('/api/inventory', inventoryRoutes);

const PORT = process.env.PORT || 3000;

app.listen(PORT, () => {
    console.log(`Servidor de inventario corriendo en http://localhost:${PORT}`);
});