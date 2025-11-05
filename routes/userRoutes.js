import express from 'express';
import {
  createUser,
  loginUser,
  getUsers,
  getUserById,
  updateUser,
  deleteUser
} from '../controllers/userController.js';

const router = express.Router();

router.post('/create', createUser);
router.post("/login",loginUser)

router.get('/getall', getUsers);
router.get('/getby_id/:id', getUserById);
router.put('/updateby_id/:id', updateUser);
router.delete('/deleteby_id/:id', deleteUser);

export default router;
