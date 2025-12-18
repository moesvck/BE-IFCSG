import express from 'express';
import db from './config/Database.js';
// import users from './models/UserModel.js'; //
import router from './routes/index.js';

const app = express();

try {
  await db.authenticate();
  console.log('hore kita terkoneksi');
  // await users.sync(); //
} catch (error) {
  console.error(error);
}

app.use(express.json());
app.use(router);

app.listen(3000, () => {
  console.log('Server running on port 3000');
});
