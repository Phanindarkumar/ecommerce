import mongoose from "mongoose";

const eventSchema = new mongoose.Schema(
  {
    actorId: { type: mongoose.Schema.Types.ObjectId, ref: "User" },
    actorRole: String,
    targetType: String,
    targetId: mongoose.Schema.Types.ObjectId,
    type: String,
    payload: Object,
  },
  { timestamps: true }
);

export default mongoose.model("Event", eventSchema);
