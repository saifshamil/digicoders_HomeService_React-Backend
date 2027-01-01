const connectDB = require("../Config/db");
const Users = require("../models/userModel");

const CreateAdmin = async () => {
  await connectDB();
  const existingAdmin = await Users.findOne({ email : 'admin@gmail.com' });
  if (existingAdmin) {
    console.log("Admin User already Exists");
    process.exit();
  }

  await Users.create({
    name: "Admin",
    email: "admin@gmail.com",
    password: "1234",
    role: "admin",
  });

  console.log("Admin Created Successfully");
  process.exit()
};

CreateAdmin()
