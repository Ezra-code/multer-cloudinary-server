import fs from "fs";
import cloudinary from "../config/cloudinary.js";

export async function uploadImage(req, res) {
  try {
    const result = await cloudinary.uploader.upload(req.file.path);
    fs.unlinkSync(req.file.path);
    res
      .status(201)
      .json({
        message: "upload successful",
        details: { url: result.secure_url },
      });
  } catch (err) {
    console.error(err);
    res.status(500).json({
      message: "Upload failed",
    });
  }
  console.log(req.body);
  console.log(req.file);
}
