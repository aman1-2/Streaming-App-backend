import {} from "express";
import fs from 'fs';
import { processVideoForHls } from "../service/video.service-.js";
export const uploadVideoController = async (req, res) => {
    if (!req.file) {
        res.status(400).json({
            success: false,
            message: "No file Uploaded"
        });
        return;
    }
    const timestamp = Date.now().toString();
    const videoPath = req.file.path;
    const outputPath = `output/${timestamp}`;
    // Send response immediately to avoid timeout and double response headers
    res.status(200).json({
        success: true,
        message: "Video uploaded successfully. Transcoding started in background.",
        videoId: timestamp,
        status: "PENDING",
    });
    // Run transcoding in the background
    processVideoForHls(videoPath, outputPath, (err, _) => {
        if (err) {
            console.error("Video processing failed for", outputPath, ":", err);
            // Clean up the uploaded raw file on error
            if (fs.existsSync(videoPath)) {
                fs.unlink(videoPath, (unlinkErr) => {
                    if (unlinkErr)
                        console.error("Error deleting source video after transcode failure:", unlinkErr);
                });
            }
            return;
        }
        // Deleting the source video after successful HLS processing
        fs.unlink(videoPath, (unlinkErr) => {
            if (unlinkErr) {
                console.error("An error occurred while deleting the source video:", unlinkErr);
            }
            else {
                console.log("Deleted source video file successfully:", videoPath);
            }
        });
    });
};
//# sourceMappingURL=video.controller.js.map