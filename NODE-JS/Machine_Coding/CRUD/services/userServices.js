const users = require("../data/userdata");

const getAllUsers = () => {
  return users;
};

const getUserById = (id) => {
  return users.find((user) => user.id === id);
};

const createUser = (name, age) => {
  const newUser = {
    id: users.length + 1,
    name,
    age
  };

  users.push(newUser);

  return newUser;
};


const updateUser = (id, updatedData) => {
  const user = users.find((user) => user.id === Number(id));

  if (!user) {
    return null;
  }

  Object.assign(user, updatedData);

  return user;
};


const deleteUser = (id) => {
  const index = users.findIndex(
    (user) => user.id === Number(id)
  );

  if (index === -1) {
    return null;
  }

  const [deletedUser] = users.splice(index, 1);

  return deletedUser;
};

module.exports = {
  getAllUsers,
  getUserById,
  createUser,
  updateUser,
  deleteUser
};