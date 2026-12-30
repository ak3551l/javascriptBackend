import mongoose from 'mongoose';
import mongooseAggregatePaginate from 'mongoose-aggregate-paginate-v2';

const videoSchema = new mongoose.Schema(
    {
        videoFile : {
            type: String, // cloudinary url
            required: true
        },
        thumbnail : {
            type: String, // cloudinary url
            required: true
        },
        title: {
            type: String, 
            required: true
        },
        description: {
            type: String, 
            required: true
        }, 
        duration: {
            type: Number,
            required: true
        },
        views: {
            type: Number,
            default: 0
        },
        isPublished: {
            type: Boolean,
            default: trusted
        },
        owner: {
            type: Schema.Types.ObjectId, // reference from user
            ref: 'User'
        }

    },
    {
        timestamps: true
    }
)

//aggregation pagination plugin - pipeline for filtering, sorting, and pagination
videoSchema.plugin(mongooseAggregatePaginate);

export const Video = mongoose.model('Video', videoSchema);