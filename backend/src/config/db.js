const mongoose = require('mongoose');

let cached = global.mongooseConn;
if (!cached) {
  cached = global.mongooseConn = { conn: null, promise: null };
}

const connectDB = async () => {
  if (cached.conn) {
    return cached.conn;
  }

  if (!cached.promise) {
    cached.promise = mongoose
      .connect(process.env.MONGO_URI, { family: 4 })
      .then((mongoose) => {
        console.log(`✅ MongoDB Terhubung: ${mongoose.connection.host}`);
        return mongoose;
      });
  }

  try {
    cached.conn = await cached.promise;
  } catch (error) {
    cached.promise = null;
    console.error("❌ Error Koneksi MongoDB:", error);
    throw error;
  }

  return cached.conn;
};

module.exports = connectDB;