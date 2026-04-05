import mongoose from "mongoose";
import dotenv from "dotenv";
import bcrypt from "bcryptjs";
import User from "../models/User.js";
import Record from "../models/Record.js";

dotenv.config();

const seedData = async () => {
  try {
    console.log("Connecting to MongoDB...");
    await mongoose.connect(process.env.MONGO_URI);
    console.log("Connected successfully.");

    // Clear existing data
    console.log("Clearing existing users and records...");
    await User.deleteMany({});
    await Record.deleteMany({});

    // Create Hashed Password
    const salt = await bcrypt.genSalt(10);
    const hashedPassword = await bcrypt.hash("password123", salt);

    // Create Users
    console.log("Creating Test Users...");
    const admin = await User.create({
      name: "Master Admin",
      email: "admin@test.com",
      password: hashedPassword,
      role: "admin",
    });

    const analyst = await User.create({
      name: "Senior Analyst",
      email: "analyst@test.com",
      password: hashedPassword,
      role: "analyst",
    });

    console.log("Users created successfully.");

    // Create Records (Total 10)
    console.log("Seeding Financial Records...");
    const records = [
      {
        user: admin._id,
        amount: 5000,
        type: "income",
        category: "Salary",
        date: new Date("2024-03-01"),
        notes: "March Salary",
      },
      {
        user: admin._id,
        amount: 1200,
        type: "expense",
        category: "Housing",
        date: new Date("2024-03-05"),
        notes: "March Rent",
      },
      {
        user: admin._id,
        amount: 250,
        type: "expense",
        category: "Food",
        date: new Date("2024-03-10"),
        notes: "Grocery Shopping",
      },
      {
        user: admin._id,
        amount: 5500,
        type: "income",
        category: "Salary",
        date: new Date("2024-04-01"),
        notes: "April Salary + Bonus",
      },
      {
        user: admin._id,
        amount: 1200,
        type: "expense",
        category: "Housing",
        date: new Date("2024-04-05"),
        notes: "April Rent",
      },
      {
        user: admin._id,
        amount: 600,
        type: "expense",
        category: "Travel",
        date: new Date("2024-04-12"),
        notes: "Petrol and Commute",
      },
      {
        user: admin._id,
        amount: 300,
        type: "expense",
        category: "Food",
        date: new Date("2024-04-15"),
        notes: "Week 2 Groceries",
      },
      {
        user: admin._id,
        amount: 1200,
        type: "income",
        category: "Investments",
        date: new Date("2024-04-18"),
        notes: "Stock Dividends",
      },
      {
        user: admin._id,
        amount: 150,
        type: "expense",
        category: "Utilities",
        date: new Date("2024-04-20"),
        notes: "Electricity Bill",
      },
      {
        user: admin._id,
        amount: 400,
        type: "expense",
        category: "Entertainment",
        date: new Date("2024-04-22"),
        notes: "Friday Night Out",
      },
    ];

    await Record.insertMany(records);
    console.log("Financial records seeded successfully.");

    console.log("\nSEEDING COMPLETE!");
    console.log("--------------------");
    console.log("Admin Email: admin@test.com");
    console.log("Analyst Email: analyst@test.com");
    console.log("Password: password123");
    console.log("--------------------");

    process.exit(0);
  } catch (error) {
    console.error("Error seeding data:", error.message);
    process.exit(1);
  }
};

seedData();
