import mongoose from 'mongoose';

const dealSchema = new mongoose.Schema(
  {
    title: {
      type: String,
      required: [true, 'Please provide a deal title'],
      trim: true,
    },
    description: {
      type: String,
      required: [true, 'Please provide a description'],
    },
    discountPercentage: {
      type: Number,
      required: [true, 'Please provide discount percentage'],
      min: 0,
      max: 100,
    },
    originalPrice: {
      type: Number,
      required: [true, 'Please provide original price'],
      min: 0,
    },
    salePrice: {
      type: Number,
      required: [true, 'Please provide sale price'],
      min: 0,
    },
    productName: {
      type: String,
      required: [true, 'Please provide product name'],
      trim: true,
    },
    image: {
      type: String,
      required: [true, 'Please provide an image'],
    },
    startDate: {
      type: Date,
      required: [true, 'Please provide start date'],
    },
    endDate: {
      type: Date,
      required: [true, 'Please provide end date'],
    },
    isActive: {
      type: Boolean,
      default: true,
    },
    priority: {
      type: Number,
      default: 0,
      min: 0,
    },
    badge: {
      type: String,
      enum: ['hot', 'new', 'limited', 'flash', 'bestseller', ''],
      default: 'hot',
    },
    maxQuantity: {
      type: Number,
      default: null,
    },
    soldCount: {
      type: Number,
      default: 0,
      min: 0,
    },
  },
  { timestamps: true }
);

// Index for efficient querying of active deals
dealSchema.index({ isActive: 1, startDate: 1, endDate: 1, priority: -1 });

// Virtual to check if deal is currently active
dealSchema.virtual('isCurrentlyActive').get(function () {
  const now = new Date();
  return this.isActive && this.startDate <= now && this.endDate >= now;
});

// Virtual to get time remaining
dealSchema.virtual('timeRemaining').get(function () {
  const now = new Date();
  if (this.endDate < now) return 0;
  return this.endDate - now;
});

// Ensure virtuals are included in JSON
dealSchema.set('toJSON', { virtuals: true });
dealSchema.set('toObject', { virtuals: true });

export default mongoose.models.Deal || mongoose.model('Deal', dealSchema);
