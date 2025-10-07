import mongoose from "mongoose";

const uri = process.env.MONGODB_URI || "mongodb+srv://23dcs138_db_user:D1M0BIlfw0RynrsD@cluster0.o9rlket.mongodb.net/?retryWrites=true&w=majority&appName=Cluster0"
export async function connectDB(uri) {
  console.log(uri);
  
  mongoose.set("strictQuery", true);
  await mongoose.connect(uri, { autoIndex: true });
  console.log("✅ MongoDB connected");
}
