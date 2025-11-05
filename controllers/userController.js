import * as userService from '../services/userService.js';

export const createUser = async (req, res) => {
  try {
    const newUser = await userService.createUser(req.body);
    res.status(201).json(newUser);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};

// export const loginUser = async (request,response) => {
//     try{
//         const {email,password} = request.body;
//         const jwtToken = await userService.validateUser(email,password)
//         if(!jwtToken){
//             response.send('error')
//         }
//         response.send({jwtToken})
//     }
//     catch(message){
//         response.status(500).send({ message: 'Error updating user', error: error.message });
//     }
// }

// export const loginUser = async (request, response) => {
//   try {
//     const { email, password } = request.body;

//     const jwtToken = await userService.validateUser(email, password);

//     if (!jwtToken) {
//       return response.status(401).json({ message: 'Invalid email or password' });
//     }

//     response.status(200).json({ jwtToken });
//   } catch (error) {
//     response.status(500).json({ message: 'Login failed', error: error.message });
//   }
// };


export const loginUser = async (request, response) => {
  try {
    const { email, password } = request.body;

    const jwtToken = await userService.validateUser(email, password);

    if (!jwtToken) {
      return response.status(401).json({ message: 'Invalid email or password' });
    }

    response.status(200).json({ jwtToken });
  } catch (error) {
    response.status(500).json({ message: 'Login failed', error: error.message });
  }
};




export const getUsers = async (req, res) => {
  try {
    const users = await userService.getUsers();
    res.status(200).json(users);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};

export const getUserById = async (req, res) => {
  try {
    const user = await userService.getUserById(req.params.id);
    if (!user) return res.status(404).json({ message: 'User not found' });
    res.status(200).json(user);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};

export const updateUser = async (req, res) => {
  try {
    const updatedUser = await userService.updateUser(req.params.id, req.body);
    res.status(200).json(updatedUser);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};

export const deleteUser = async (req, res) => {
  try {
    await userService.deleteUser(req.params.id);
    res.status(204).send();
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};
