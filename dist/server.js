import "dotenv/config";
import express from 'express';
import userRoutes from './routes/user.route.js';
const app = express();
const PORT = 3000;
app.use(express.json());
app.use(userRoutes);
app.listen(PORT, () => {
    console.log('Server rodando http://localhost:' + PORT);
});
//# sourceMappingURL=server.js.map