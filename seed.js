import dotenv from "dotenv";
import bcrypt from "bcryptjs";
import mongoose from "mongoose";

import connectDB from "./src/configs/db.js";
import User from "./src/models/User.js";
import Category from "./src/models/Category.js";
import Post from "./src/models/Post.js";

dotenv.config();

const seed = async () => {
    try {
        await connectDB();

        await Promise.all([
            User.deleteMany({}),
            Category.deleteMany({}),
            Post.deleteMany({})
        ]);
        console.log("Cleared existing data");

        const hashPassword = await bcrypt.hash("12341234", 10);

        const users = await User.insertMany([
            {
                username: "admin",
                email: "admin@gmail.com",
                password: hashPassword
            }
        ]);
        console.log(`Seeded ${users.length} users`);

        const categories = await Category.insertMany([
            { name: "Technology", description: "News and tutorials about technology" },
            { name: "Travel", description: "Travel guides and experiences" },
            { name: "Food", description: "Recipes and restaurant reviews" },
            { name: "Sports", description: "Sports news and highlights" }
        ]);
        console.log(`Seeded ${categories.length} categories`);

        const posts = await Post.insertMany([
            {
                title: "Getting Started with Node.js",
                description: "A beginner friendly guide to building your first Node.js application.",
                category: categories[0]._id,
                image: "https://res.cloudinary.com/demo/image/upload/sample.jpg",
                create_by: users[0]._id
            },
            {
                title: "Top 10 Places to Visit in Cambodia",
                description: "Explore the most beautiful destinations across Cambodia.",
                category: categories[1]._id,
                image: "https://res.cloudinary.com/demo/image/upload/sample.jpg",
                create_by: users[1]._id
            },
            {
                title: "Easy Fried Rice Recipe",
                description: "A simple and delicious fried rice recipe for busy weekdays.",
                category: categories[2]._id,
                image: "https://res.cloudinary.com/demo/image/upload/sample.jpg",
                create_by: users[2]._id
            },
            {
                title: "How to Train for a Marathon",
                description: "Practical training tips to prepare for your first marathon.",
                category: categories[3]._id,
                image: "https://res.cloudinary.com/demo/image/upload/sample.jpg",
                create_by: users[0]._id
            },
            {
                title: "Understanding MongoDB Aggregation",
                description: "Learn how to use the aggregation pipeline with practical examples.",
                category: categories[0]._id,
                image: "https://res.cloudinary.com/demo/image/upload/sample.jpg",
                create_by: users[1]._id
            }
        ]);
        console.log(`Seeded ${posts.length} posts`);

        console.log("Seeding completed successfully");
    } catch (error) {
        console.error("Seeding failed:", error);
        process.exitCode = 1;
    } finally {
        await mongoose.connection.close();
    }
};

seed();
