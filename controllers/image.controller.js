import sharp from "sharp";
import supabase from "../utils/supabase.js";
import crypto from "crypto";

export const uploadImage = async (req, res) => {
  // console.log("inside image controller")
  try {
    if (!req.file) {
      return res.status(400).json({ message: "No image uploaded" });
    }

    // 1️⃣ Compress image
    const compressed = await sharp(req.file.buffer)
      .rotate()
      .jpeg({ quality: 80 })
      .toBuffer();

    // 2️⃣ Create unique file name
    const fileName = `portfolio/${crypto.randomUUID()}.jpg`;

    // 3️⃣ Upload to Supabase Storage
    const { error: uploadError } = await supabase.storage
      .from(process.env.SUPABASE_BUCKET)
      .upload(fileName, compressed, {
        contentType: "image/jpeg",
      });

    if (uploadError) throw uploadError;

    // 4️⃣ Get public URL
    const { data } = supabase.storage
      .from(process.env.SUPABASE_BUCKET)
      .getPublicUrl(fileName);

    // 5️⃣ Save URL in Supabase DB
    const { error: dbError } = await supabase
      .from("portfolio_images")
      .insert([{ image_url: data.publicUrl }]);

    if (dbError) throw dbError;

    res.status(201).json({
      success: true,
      imageUrl: data.publicUrl,
    });
  } catch (err) {
    console.error(err);
    res.status(500).json({ message: "Image upload failed" });
  }
};

export const getImages = async (req, res) => {
  try {
    const { data, error } = await supabase
      .from("portfolio_images")
      .select("*")
      .order("created_at", { ascending: false })
      .limit(50);

    if (error) throw error;

    res.json(data);
  } catch (err) {
    res.status(500).json({ message: "Failed to fetch images" });
  }
};


export const deleteImage = async (req, res) => {
  try {
    const { id, imageUrl } = req.body;

    if (!id || !imageUrl) {
      return res.status(400).json({
        message: "Image id and imageUrl are required",
      });
    }

    // 1️⃣ Extract file path from Supabase public URL
    const bucketName = process.env.SUPABASE_BUCKET;

    const filePath = imageUrl.split(
      `/storage/v1/object/public/${bucketName}/`
    )[1];

    if (!filePath) {
      return res.status(400).json({
        message: "Invalid image URL",
      });
    }

    // 2️⃣ Delete from Supabase Storage
    const { error: storageError } = await supabase.storage
      .from(bucketName)
      .remove([filePath]);

    if (storageError) throw storageError;

    // 3️⃣ Delete from Supabase Database
    const { error: dbError } = await supabase
      .from("portfolio_images")
      .delete()
      .eq("id", id);

    if (dbError) throw dbError;

    res.json({
      success: true,
      message: "Image deleted successfully",
    });
  } catch (err) {
    console.error(err);
    res.status(500).json({
      message: "Failed to delete image",
    });
  }
};
