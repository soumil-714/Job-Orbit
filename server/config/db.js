import mongoose from "mongoose";

// Function to Connect the Mongodb database
const connectDB = async () => {

        mongoose.connection.on('connected', () => {
            console.log("Database Connected");
        });

        await mongoose.connect(`${process.env.MONGODB_URI}/job-orbit`);
};

export default connectDB;