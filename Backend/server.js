import express from "express";
import dotenv from "dotenv";
import cors from "cors";
import connectDB from "./config/db.js";
import authRoutes from "./routes/authRoutes.js";
import customerRoutes from "./routes/customerRoutes.js";
import inventoryRoutes from "./routes/InventoryRoutes.js";
import orderRoutes from "./routes/OrderRoutes.js";
import productRoutes from "./routes/ProductRoutes.js";
import quotation from "./routes/QuotationRoutes.js";
import supplierRoute from "./routes/SupplierRoutes.js"

dotenv.config();

const app = express();
const port = process.env.PORT || 5000
app.use(cors());
app.use(express.json());



app.use('/api', authRoutes);
app.use('/api', customerRoutes);
app.use('/api', inventoryRoutes);
app.use('/api',orderRoutes);
app.use('/api', productRoutes);
app.use('/api', quotation);
app.use('/api', supplierRoute);

app.use((req,res)=>{
  res.status(404).json({
    message:"Route not found"
  })
})

try{
  await connectDB();

  app.listen(port, "0.0.0.0", () =>{
    console.log(`Aeroloine Server is running Successfully ${port}`);
  });
}catch (error){
console.log("Database Connection Failed", error.message);
process.exit(1)
};
