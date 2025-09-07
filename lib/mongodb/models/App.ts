import mongoose, { Document, Schema } from 'mongoose';

export interface IApp extends Document {
  name: string;
  description?: string;
}

const AppSchema: Schema = new Schema({
  name: {
    type: String,
    required: [true, 'Please provide an application name.'],
    maxlength: [60, 'Name cannot be more than 60 characters'],
    unique : true
  },
  description: {
    type: String,
    maxlength: [200, 'Description cannot be more than 200 characters'],
  },
  apiKey :{
    type : String,
    required : true,
    unique : true
  } 
});

export default mongoose.models.App || mongoose.model<IApp>('App', AppSchema);
