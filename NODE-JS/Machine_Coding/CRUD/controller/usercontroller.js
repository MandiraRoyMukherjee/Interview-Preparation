const userService = require("../services/userServices");

const getUsers = (req, res) => {
  const users = userService.getAllUsers();

  res.status(200).json(users);
};

const getUserById = (req, res) => {
  const id = Number(req.params.id);

  const user = userService.getUserById(id);

  if (!user) {
    return res.status(404).json({
      message: "User not found"
    });
  }

  res.status(200).json(user);
};

const createUser = (req, res) => {
    try{
  const { name, age } = req.body;

  if (!name || !age) {
    return res.status(400).json({
      message: "Name and age are required"
    });
  }

  const user = userService.createUser(name, age);

  res.status(201).json(user);
}
catch(error){
next(error)
}
};


const updateUser = (req, res) => {
  const updatedUser = userService.updateUser(
    req.params.id,
    req.body
  );

  if (!updatedUser) {
    return res.status(404).json({
      message: "User not found",
    });
  }

  return res.status(200).json({
    message: "User updated successfully",
    data: updatedUser,
  });
};

const deleteUser = (req, res) => {
  const id = Number(req.params.id);

  const deletedUser = userService.deleteUser(id);

  if (!deletedUser) {
    return res.status(404).json({
      message: "User not found"
    });
  }

  res.status(200).json({
    message: "User deleted successfully"
  });
};

module.exports = {
  getUsers,
  getUserById,
  createUser,
  updateUser,
  deleteUser
};