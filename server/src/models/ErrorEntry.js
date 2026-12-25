import mongoose from 'mongoose';

const errorEntrySchema = new mongoose.Schema(
  {
    fingerprint: { type: String, required: true, unique: true },
    errorText: { type: String, required: true, maxlength: 10000 },
    cause: { type: String, required: true, trim: true, maxlength: 2000 },
    fix: { type: String, required: true, trim: true, maxlength: 5000 },
    seenCount: { type: Number, default: 0 },
  },
  { timestamps: true }
);

export default mongoose.model('ErrorEntry', errorEntrySchema);