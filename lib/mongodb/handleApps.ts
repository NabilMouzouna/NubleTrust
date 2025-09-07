import connectDB from "./connectToDB";
import App from '@/lib/mongodb/models/App'
import crypto from "crypto";

export async function getApps(){
        await connectDB()
        return await App.find()
}

export async function createApp(data: { name: string; description?: string; }) {
        await connectDB()
        const apiKey = crypto.randomBytes(32).toString("hex");
        const app = new App({ ...data, apiKey });
        return await app.save();
      }
      
      export async function getAppById(id: string) {
        return await App.findById(id).exec();
      }
      
      export async function getAppByApiKey(apiKey: string) {
        return await App.findOne({ apiKey }).exec();
      }
      
      export async function updateApp(
        id: string,
        data: Partial<{ name: string; description?: string; apiKey: string }>
      ) {
        return await App.findByIdAndUpdate(id, data, { new: true }).exec();
      }
      
      export async function deleteApp(id: string) {
        return await App.findByIdAndDelete(id).exec();
      }
      