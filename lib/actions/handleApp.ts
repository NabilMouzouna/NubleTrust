import { connectDB } from "../mongodb";
import { revalidatePath } from "next/cache";
import { ObjectId } from "mongodb";

// create app action
export async function createApp(formData: FormData) {
    'use server';
    const db = await connectDB();
    const apps = db.collection('apps');
    const name = formData.get('name') as string;
    const description = formData.get('description') as string;
    const result = await apps.insertOne({ name, description });
    revalidatePath('/console');
    return { _id: result.insertedId.toString() };
}

// get apps action
export async function getApps() {
    'use server';
    const db = await connectDB();
    const apps = db.collection('apps');
    return apps.find().toArray();
}

// get app action
export async function getApp(id: string) {
    'use server';
    const db = await connectDB();
    const apps = db.collection('apps');
    return apps.findOne({ _id: new ObjectId(id) });
}

// delete app action
export async function deleteApp(id: string) {
    'use server';
    const db = await connectDB();
    const apps = db.collection('apps');
    return apps.deleteOne({ _id: new ObjectId(id) });
}

// update app action
export async function updateApp(id: string, formData: FormData) {
    'use server';
    const db = await connectDB();
    const apps = db.collection('apps');
    return apps.updateOne({ _id: new ObjectId(id) }, { $set: { name: formData.get('name'), description: formData.get('description') } });
}