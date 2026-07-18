const bcrypt = require("bcrypt");
const Agent = require("../models/auth.model"); 

const createDefaultAdmin = async () => {
  try {
    const admin = await Agent.findOne({
      email: "admin@gmail.com"
    });

    if (!admin) {
      const hashedPassword = await bcrypt.hash("admin123", 10);

      await Agent.create({
        name: "Admin",
        email: "admin@gmail.com",
        password: hashedPassword,
      });

      console.log("✅ Default Admin Created");
    } else {
      console.log("✅ Admin already exists");
    }
  } catch (err) {
    console.error(err);
  }
};

module.exports = createDefaultAdmin;