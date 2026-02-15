// No-op DB connector when using CSV storage.
const connectDB = async () => {
  console.log('Using CSV storage; no MongoDB connection required.');
};

export default connectDB;
