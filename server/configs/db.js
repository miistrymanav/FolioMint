import mongoose from "mongoose";

const connectDB = async () => {
  try {
    mongoose.connection.on("connected", () => {
      console.log("Database Connected Successfully");
    });

    let mongodbURL = process.env.MONGODB_URL;
    const projectName = "FolioMint";

    if (!mongodbURL) {
      throw new Error("MONGODB_URL is not defined");
    }
    if (mongodbURL.endsWith("/")) {
      mongodbURL = mongodbURL.slice(0, -1);
    }

    await mongoose.connect(`${mongodbURL}/${projectName}`);
  } catch (error) {
    console.error("Error connecting to MongoDB:", error);
  }
};

export default connectDB;
