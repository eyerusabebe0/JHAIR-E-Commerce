const mongoose = require("mongoose");

const connectDB = async () => {
  try {
    const conn = await mongoose.connect(process.env.MONGO_URI);
    console.log(`✅ MongoDB Connected: ${conn.connection.host}`);
    console.log(`📊 Database: ${conn.connection.name}`);
    
    // ✅ ADD THIS - Get the actual database name being used
    console.log(`🔍 Actual DB path: ${conn.connection.db.databaseName}`);
    
    // ✅ ADD THIS - List all collections
    const collections = await conn.connection.db.listCollections().toArray();
    console.log(`📚 Collections in this DB:`, collections.map(c => c.name));
    
  } catch (error) {
    console.error(`❌ Error: ${error.message}`);
    process.exit(1);
  }
};

module.exports = connectDB;  