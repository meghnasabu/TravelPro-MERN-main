const express = require("express");
const dns = require("node:dns");
dns.setServers(["8.8.8.8", "1.1.1.1"]);
const mongoose = require("mongoose");
const cors = require("cors");
const multer = require("multer");
const fs = require("fs");
const path = require("path");
const mailer = require('nodemailer');

const app = express();
const PORT = 5000;

app.use(cors());
app.use(express.json());
app.use(express.urlencoded({ extended: true }));
app.use(express.static("public"));

app.listen(PORT, () => {
  console.log(`🚀 Server running at http://localhost:${PORT}`);
  mongoose
    .connect("mongodb+srv://meghna_db:meghna_db@cluster0.dhukwkn.mongodb.net/db_mainproject")
    .then(() => console.log("✅ MongoDB connected successfully"))
    .catch((err) => {
      console.error("❌ MongoDB connection error:", err.message);
      process.exit(1);
    });

});


var transporter = mailer.createTransport({
  service: "gmail",
  auth: {
    user: "globeeventportal@gmail.com", //from email Id
    pass: "kaso hmks jcju elzf", // App password created from google account
  },
});
function sendEmail(to, content) {
  const mailOptions = {
    from: "globeeventportal@gmail.com", //from email Id for recipient can view
    to,
    subject: "Verification",
    html: content,

  };
  transporter.sendMail(mailOptions, function (error, info) {
    if (error) {
      console.log(error);
    } else {
      console.log("Email sented");
    }
  });
}
// -------------------- File Upload Setup --------------------
const storage = multer.diskStorage({
  destination: (req, file, cb) => {
    const dir = "./public/uploads";
    if (!fs.existsSync(dir)) fs.mkdirSync(dir, { recursive: true });
    cb(null, dir);
  },
  filename: (req, file, cb) => {
    cb(null, Date.now() + path.extname(file.originalname));
  },
});
const upload = multer({ storage });

// -------------------- Schemas & Models of Admin --------------------
const adminSchema = new mongoose.Schema(
  {
    adminName: { type: String, required: true, trim: true },
    adminEmail: { type: String, required: true, trim: true },
    adminPassword: { type: String, required: true, trim: true }
  },
  { collection: "admin", timestamps: true }
);

const Admin = mongoose.model("Admin", adminSchema);

/* ✅ CREATE (Register Admin) */
app.post("/admin", async (req, res) => {
  try {
    const { adminName, adminEmail, adminPassword } = req.body;

    if (!adminName || !adminEmail || !adminPassword) {
      return res.status(400).json({ message: "All fields are required" });
    }

    const exists = await Admin.findOne({ adminEmail });
    if (exists) {
      return res.status(409).json({ message: "Email already registered" });
    }

    const created = await Admin.create({ adminName, adminEmail, adminPassword });

    res.json({
      message: "Admin created successfully",
      data: {
        adminId: created._id,
        adminName: created.adminName,
        adminEmail: created.adminEmail,
        createdAt: created.createdAt,
        updatedAt: created.updatedAt,
      },
    });
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
});

/* ✅ READ ALL */
app.get("/admin", async (req, res) => {
  try {
    const data = await Admin.find()
      .sort({ createdAt: -1 })
      .select("-adminPassword"); // hide password in list

    res.json({ data });
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
});

/* ✅ READ BY ID */
app.get("/admin/:id", async (req, res) => {
  try {
    const admin = await Admin.findById(req.params.id).select("-adminPassword");
    if (!admin) return res.status(404).json({ message: "Admin not found" });

    res.json({ data: admin });
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
});

/* ✅ UPDATE (name/email/password) */
app.put("/admin/:id", async (req, res) => {
  try {
    const { adminName, adminEmail, adminPassword } = req.body;

    // optional: prevent duplicate email if changing email
    if (adminEmail) {
      const exists = await Admin.findOne({
        adminEmail,
        _id: { $ne: req.params.id },
      });
      if (exists) return res.status(409).json({ message: "Email already used" });
    }

    const updated = await Admin.findByIdAndUpdate(
      req.params.id,
      { ...(adminName && { adminName }), ...(adminEmail && { adminEmail }), ...(adminPassword && { adminPassword }) },
      { new: true }
    ).select("-adminPassword");

    if (!updated) return res.status(404).json({ message: "Admin not found" });

    res.json({ message: "Admin updated successfully", data: updated });
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
});

/* ✅ DELETE */
app.delete("/admin/:id", async (req, res) => {
  try {
    const deleted = await Admin.findByIdAndDelete(req.params.id);
    if (!deleted) return res.status(404).json({ message: "Admin not found" });

    res.json({ message: "Admin deleted successfully" });
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
});

// -------------------- Schemas & Models of country --------------------
const countrySchema = new mongoose.Schema(
  {
    countryName: { type: String, required: true, trim: true }
  },
  { collection: "Country", timestamps: true }
);

const Country = mongoose.model("country", countrySchema);
// INSERT
app.post("/country", async (req, res) => {
  try {
    const { countryName } = req.body;
    await Country.create({ countryName });
    res.json({ message: "Country inserted successfully" });
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
});

// GET ALL
app.get("/country", async (req, res) => {
  try {
    const data = await Country.aggregate([
      {
        $project: {
          countryId: "$_id",
          countryName: "$countryName",
          _id: 0,
        },
      },
    ]);
    res.json({ data });
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
});

// UPDATE
app.put("/country/:id", async (req, res) => {
  try {
    const { countryName } = req.body;
    await Country.findByIdAndUpdate(req.params.id, { countryName });
    res.json({ message: "Country updated successfully" });
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
});

// DELETE
app.delete("/country/:id", async (req, res) => {
  try {
    await Country.findByIdAndDelete(req.params.id);
    res.json({ message: "Country deleted successfully" });
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
});

// -------------------- Schemas & Models of city --------------------
const citySchema = new mongoose.Schema(
  {
    cityName: { type: String, required: true, trim: true },
    countryId: { type: mongoose.Schema.Types.ObjectId, ref: "country", required: true },
  },
  { collection: "City", timestamps: true }
);

const City = mongoose.model("city", citySchema);

// ✅ INSERT CITY
app.post("/city", async (req, res) => {
  try {
    const { cityName, countryId } = req.body;

    if (!cityName || !cityName.trim()) {
      return res.status(400).json({ message: "City name required" });
    }
    if (!countryId) {
      return res.status(400).json({ message: "Country required" });
    }

    await City.create({ cityName: cityName.trim(), countryId });
    res.json({ message: "City inserted successfully" });
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
});

// ✅ GET ALL CITY (with countryName)
app.get("/city", async (req, res) => {
  try {
    const data = await City.aggregate([
      {
        $lookup: {
          from: "Country",          // collection name (because you used { collection: "Country" })
          localField: "countryId",
          foreignField: "_id",
          as: "country",
        },
      },
      { $unwind: "$country" },
      {
        $project: {
          cityId: "$_id",
          cityName: "$cityName",
          countryId: "$country._id",
          countryName: "$country.countryName",
          createdAt: 1,
          updatedAt: 1,
          _id: 0,
        },
      },
      { $sort: { createdAt: -1 } },
    ]);

    res.json({ data });
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
});

// ✅ GET CITY BY ID
app.get("/city/:id", async (req, res) => {
  try {
    const c = await City.findById(req.params.id);
    if (!c) return res.status(404).json({ message: "City not found" });

    res.json({
      data: {
        cityId: c._id,
        cityName: c.cityName,
        countryId: c.countryId,
        createdAt: c.createdAt,
        updatedAt: c.updatedAt,
      },
    });
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
});

// ✅ UPDATE CITY
app.put("/city/:id", async (req, res) => {
  try {
    const { cityName, countryId } = req.body;

    if (!cityName || !cityName.trim()) {
      return res.status(400).json({ message: "City name required" });
    }
    if (!countryId) {
      return res.status(400).json({ message: "Country required" });
    }

    const updated = await City.findByIdAndUpdate(
      req.params.id,
      { cityName: cityName.trim(), countryId },
      { new: true }
    );

    if (!updated) return res.status(404).json({ message: "City not found" });

    res.json({ message: "City updated successfully" });
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
});

// ✅ DELETE CITY
app.delete("/city/:id", async (req, res) => {
  try {
    const deleted = await City.findByIdAndDelete(req.params.id);
    if (!deleted) return res.status(404).json({ message: "City not found" });

    res.json({ message: "City deleted successfully" });
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
});


// -------------------- Schemas & Models of location --------------------
const locationSchema = new mongoose.Schema(
  {
    locationName: { type: String, required: true, trim: true },
    locationPhoto: { type: String, required: true, trim: true },
    cityId: { type: mongoose.Schema.Types.ObjectId, ref: "city", required: true },
  },
  { collection: "location", timestamps: true }
);

const Location = mongoose.model("location", locationSchema);


app.get("/cityByCountry/:countryId", async (req, res) => {
  try {
    const data = await City.aggregate([
      { $match: { countryId: new mongoose.Types.ObjectId(req.params.countryId) } },
      {
        $project: {
          cityId: "$_id",
          cityName: "$cityName",
          countryId: "$countryId",
          _id: 0,
        },
      },
      { $sort: { cityName: 1 } },
    ]);
    res.json({ data });
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
});




// INSERT
app.post("/location", upload.single("locationPhoto"), async (req, res) => {
  try {
    const { locationName, cityId } = req.body;
    if (!locationName?.trim()) return res.status(400).json({ message: "Location name required" });
    if (!cityId) return res.status(400).json({ message: "City required" });

    const photoPath = req.file ? `/uploads/${req.file.filename}` : "";
    if (!photoPath) return res.status(400).json({ message: "Photo required" });

    await Location.create({ locationName: locationName.trim(), cityId, locationPhoto: photoPath });
    res.json({ message: "Location inserted successfully" });
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
});

// SELECT (list)
app.get("/location", async (req, res) => {
  try {
    const data = await Location.aggregate([
      { $lookup: { from: "City", localField: "cityId", foreignField: "_id", as: "city" } },
      { $unwind: "$city" },
      { $lookup: { from: "Country", localField: "city.countryId", foreignField: "_id", as: "country" } },
      { $unwind: "$country" },
      {
        $project: {
          locationId: "$_id",
          locationName: "$locationName",
          locationPhoto: "$locationPhoto",
          cityId: "$city._id",
          cityName: "$city.cityName",
          countryId: "$country._id",
          countryName: "$country.countryName",
          _id: 0,
        },
      },
      { $sort: { locationName: 1 } },
    ]);
    res.json({ data });
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
});

// UPDATE (photo optional)
app.put("/location/:id", upload.single("locationPhoto"), async (req, res) => {
  try {
    const { locationName, cityId } = req.body;
    if (!locationName?.trim()) return res.status(400).json({ message: "Location name required" });
    if (!cityId) return res.status(400).json({ message: "City required" });

    const update = { locationName: locationName.trim(), cityId };
    if (req.file) update.locationPhoto = `/uploads/${req.file.filename}`;

    const updated = await Location.findByIdAndUpdate(req.params.id, update, { new: true });
    if (!updated) return res.status(404).json({ message: "Location not found" });

    res.json({ message: "Location updated successfully" });
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
});

// DELETE
app.delete("/location/:id", async (req, res) => {
  try {
    const deleted = await Location.findByIdAndDelete(req.params.id);
    if (!deleted) return res.status(404).json({ message: "Location not found" });
    res.json({ message: "Location deleted successfully" });
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
});


app.get("/locationByCity/:cityId", async (req, res) => {
  try {
    const data = await Location.aggregate([
      { $match: { cityId: new mongoose.Types.ObjectId(req.params.cityId) } },
      {
        $project: {
          locationId: "$_id",
          locationName: "$locationName",
          locationPhoto: "$locationPhoto",
          _id: 0,
        },
      },
      { $sort: { locationName: 1 } },
    ]);
    res.json({ data });
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
});



// -------------------- Schemas & Models of gallery --------------------
const gallerySchema = new mongoose.Schema(
  {
    galleryFile: { type: String, required: true, trim: true },
    HiddenSpot: { type: mongoose.Schema.Types.ObjectId, ref: "HiddenSpot" },
    activityId: { type: mongoose.Schema.Types.ObjectId, ref: "Activity" },
    locationId: { type: mongoose.Schema.Types.ObjectId, ref: "Location" },
    packageId: { type: mongoose.Schema.Types.ObjectId, ref: "Package" },
    packageLocationId: { type: mongoose.Schema.Types.ObjectId, ref: "packageLocation" }
  },
  { collection: "Gallery", timestamps: true }
);

const Gallery = mongoose.model("Gallery", gallerySchema);
app.post("/gallery/location/:locationId", upload.single("galleryFile"), async (req, res) => {
  try {
    const { locationId } = req.params;

    if (!req.file) return res.status(400).json({ message: "Gallery file required" });

    const filePath = `/uploads/${req.file.filename}`;

    await Gallery.create({
      galleryFile: filePath,
      locationId: locationId,

      // all others null automatically (because default null)
      hiddenSpotId: null,
      activityId: null,
      packageId: null,
      packageLocationId: null,
    });

    res.json({ message: "Gallery added for location successfully" });
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
});


app.get("/gallery/location/:locationId", async (req, res) => {
  try {
    const { locationId } = req.params;

    const data = await Gallery.aggregate([
      { $match: { locationId: new mongoose.Types.ObjectId(locationId) } },
      {
        $project: {
          galleryId: "$_id",
          galleryFile: "$galleryFile",
          locationId: "$locationId",
          createdAt: 1,
          _id: 0,
        },
      },
      { $sort: { createdAt: -1 } },
    ]);

    res.json({ data });
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
});


app.delete("/gallery/:id", async (req, res) => {
  try {
    const deleted = await Gallery.findByIdAndDelete(req.params.id);
    if (!deleted) return res.status(404).json({ message: "Gallery not found" });
    res.json({ message: "Gallery deleted" });
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
});


app.post("/gallery/package/:packageId", upload.single("galleryFile"), async (req, res) => {
  try {
    const { packageId } = req.params;

    if (!req.file) return res.status(400).json({ message: "File required" });

    const filePath = `/uploads/${req.file.filename}`;

    await Gallery.create({
      galleryFile: filePath,
      packageId,

      // others null (default null also ok)
      hiddenSpotId: null,
      activityId: null,
      locationId: null,
      packageLocationId: null,
    });

    res.json({ message: "Package gallery uploaded" });
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
});



app.get("/gallery/package/:packageId", async (req, res) => {
  try {
    const { packageId } = req.params;

    const data = await Gallery.aggregate([
      { $match: { packageId: new mongoose.Types.ObjectId(packageId) } },
      {
        $project: {
          galleryId: "$_id",
          galleryFile: 1,
          packageId: 1,
          createdAt: 1,
          _id: 0,
        },
      },
      { $sort: { createdAt: -1 } },
    ]);

    res.json({ data });
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
});


app.delete("/gallery/:id", async (req, res) => {
  try {
    const deleted = await Gallery.findByIdAndDelete(req.params.id);
    if (!deleted) return res.status(404).json({ message: "Gallery not found" });
    res.json({ message: "Deleted" });
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
});

const packageSchema = new mongoose.Schema(
  {
    packageName: { type: String, required: true, trim: true },
    packageDetails: { type: String, required: true, trim: true },
    packagePricePerHead: { type: String, required: true, trim: true },

    // 👇 Status default 0
    packageStatus: { type: Number, default: 0 },

    packagePhoto: { type: String, required: true, trim: true },
    packageDuration: { type: String, required: true, trim: true },
  },
  { collection: "Package", timestamps: true }
);

const Package = mongoose.model("Package", packageSchema);


app.post("/package", upload.single("packagePhoto"), async (req, res) => {
  try {
    const { packageName, packageDetails, packagePricePerHead, packageDuration } = req.body;

    if (!packageName?.trim()) return res.status(400).json({ message: "Package name required" });
    if (!packageDetails?.trim()) return res.status(400).json({ message: "Details required" });
    if (!packagePricePerHead?.trim()) return res.status(400).json({ message: "Price required" });
    if (!packageDuration?.trim()) return res.status(400).json({ message: "Duration required" });

    const photoPath = req.file ? `/uploads/${req.file.filename}` : "";
    if (!photoPath) return res.status(400).json({ message: "Photo required" });

    await Package.create({
      packageName,
      packageDetails,
      packagePricePerHead,
      packageDuration,
      packagePhoto: photoPath,

      // 👇 automatically set
      packageStatus: 0
    });

    res.json({ message: "Package inserted successfully" });
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
});


app.get("/package", async (req, res) => {
  try {
    const data = await Package.find().sort({ createdAt: -1 });
    res.json({
      data: data.map((p) => ({
        packageId: p._id,
        packageName: p.packageName,
        packageDetails: p.packageDetails,
        packagePricePerHead: p.packagePricePerHead,
        packageStatus: p.packageStatus,
        packagePhoto: p.packagePhoto,
        packageDuration: p.packageDuration,
        createdAt: p.createdAt,
        updatedAt: p.updatedAt,
      })),
    });
  } catch (err) {
    console.error("GET /package ERROR:", err);
    res.status(500).json({ message: err.message });
  }
});

// ✅ GET BY ID
app.get("/package/:id", async (req, res) => {
  try {
    const p = await Package.findById(req.params.id);
    if (!p) return res.status(404).json({ message: "Package not found" });

    res.json({
      data: {
        packageId: p._id,
        packageName: p.packageName,
        packageDetails: p.packageDetails,
        packagePricePerHead: p.packagePricePerHead,
        packageStatus: p.packageStatus,
        packageDuration: p.packageDuration,
        packagePhoto: p.packagePhoto,
        createdAt: p.createdAt,
        updatedAt: p.updatedAt,
      },
    });
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
});

// ✅ UPDATE (photo optional)
app.put("/package/:id", upload.single("packagePhoto"), async (req, res) => {
  try {
    const { packageName, packageDetails, packagePricePerHead, packageStatus, packageDuration } = req.body;

    if (!packageName?.trim()) return res.status(400).json({ message: "Package name required" });
    if (!packageDetails?.trim()) return res.status(400).json({ message: "Package details required" });
    if (!packagePricePerHead?.trim()) return res.status(400).json({ message: "Price per head required" });
    if (!packageStatus?.trim()) return res.status(400).json({ message: "Status required" });
    if (!packageDuration?.trim()) return res.status(400).json({ message: "Duration required" });

    const update = {
      packageName: packageName.trim(),
      packageDetails: packageDetails.trim(),
      packagePricePerHead: packagePricePerHead.trim(),
      packageStatus: packageStatus.trim(),
      packageDuration: packageDuration.trim(),
    };

    if (req.file) update.packagePhoto = `/uploads/${req.file.filename}`;

    const updated = await Package.findByIdAndUpdate(req.params.id, update, { new: true });
    if (!updated) return res.status(404).json({ message: "Package not found" });

    res.json({ message: "Package updated successfully" });
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
});

// ✅ DELETE
app.delete("/package/:id", async (req, res) => {
  try {
    const deleted = await Package.findByIdAndDelete(req.params.id);
    if (!deleted) return res.status(404).json({ message: "Package not found" });

    res.json({ message: "Package deleted successfully" });
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
});

// -------------------- Schemas & Models of package location --------------------
const packageLocationSchema = new mongoose.Schema(
  {
    packageLocationDetails: { type: String, required: true, trim: true },
    packageLocationPhoto: { type: String, required: true, trim: true },
    locationId: { type: mongoose.Schema.Types.ObjectId, ref: "Location", required: true },
    packageId: { type: mongoose.Schema.Types.ObjectId, ref: "Package", required: true },
  },
  { collection: "packageLocation", timestamps: true }
);

const PackageLocation = mongoose.model("PackageLocation", packageLocationSchema);


// INSERT
app.post("/packageLocation", upload.single("packageLocationPhoto"), async (req, res) => {
  try {
    const { packageLocationDetails, locationId, packageId } = req.body;

    if (!packageLocationDetails?.trim())
      return res.status(400).json({ message: "Details required" });
    if (!locationId) return res.status(400).json({ message: "Location required" });
    if (!packageId) return res.status(400).json({ message: "Package required" });

    const photoPath = req.file ? `/uploads/${req.file.filename}` : "";
    if (!photoPath) return res.status(400).json({ message: "Photo required" });

    await PackageLocation.create({
      packageLocationDetails: packageLocationDetails.trim(),
      packageLocationPhoto: photoPath,
      locationId,
      packageId,
    });

    res.json({ message: "Package location inserted" });
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
});

// SELECT by packageId (list)
app.get("/packageLocationByPackage/:packageId", async (req, res) => {
  try {
    const { packageId } = req.params;

    const data = await PackageLocation.aggregate([
      { $match: { packageId: new mongoose.Types.ObjectId(packageId) } },
      { $lookup: { from: "location", localField: "locationId", foreignField: "_id", as: "loc" } },
      { $unwind: "$loc" },
      { $lookup: { from: "City", localField: "loc.cityId", foreignField: "_id", as: "city" } },
      { $unwind: "$city" },
      { $lookup: { from: "Country", localField: "city.countryId", foreignField: "_id", as: "country" } },
      { $unwind: "$country" },
      {
        $project: {
          packageLocationId: "$_id",
          packageLocationDetails: 1,
          packageLocationPhoto: 1,
          packageId: 1,
          locationId: "$loc._id",
          locationName: "$loc.locationName",
          cityId: "$city._id",
          cityName: "$city.cityName",
          countryId: "$country._id",
          countryName: "$country.countryName",
          createdAt: 1,
          _id: 0,
        },
      },
      { $sort: { createdAt: -1 } },
    ]);

    res.json({ data });
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
});


app.get("/packageLocationByPackageForUser/:packageId", async (req, res) => {
  try {

    const { packageId } = req.params;

    const data = await PackageLocation.aggregate([

      {
        $match: { packageId: new mongoose.Types.ObjectId(packageId) }
      },

      // Location
      {
        $lookup: {
          from: "location",
          localField: "locationId",
          foreignField: "_id",
          as: "loc"
        }
      },
      { $unwind: "$loc" },

      // City
      {
        $lookup: {
          from: "City",
          localField: "loc.cityId",
          foreignField: "_id",
          as: "city"
        }
      },
      { $unwind: "$city" },

      // Country
      {
        $lookup: {
          from: "Country",
          localField: "city.countryId",
          foreignField: "_id",
          as: "country"
        }
      },
      { $unwind: "$country" },

      // Accommodation
      {
        $lookup: {
          from: "Accomadation",
          localField: "locationId",
          foreignField: "locationId",
          as: "accom"
        }
      },
      { $unwind: { path: "$accom", preserveNullAndEmptyArrays: true } },

      // Activities
      {
        $lookup: {
          from: "Activity",
          localField: "locationId",
          foreignField: "locationId",
          as: "activities"
        }
      },

      // ⭐ Gallery
      {
        $lookup: {
          from: "Gallery",
          localField: "locationId",
          foreignField: "locationId",
          as: "gallery"
        }
      },

      // Package
      {
        $lookup: {
          from: "Package",
          localField: "packageId",
          foreignField: "_id",
          as: "package"
        }
      },
      { $unwind: "$package" },

      {
        $project: {

          packageLocationId: "$_id",
          packageLocationDetails: 1,
          packageLocationPhoto: 1,

          packageName: "$package.packageName",
          packagePricePerHead: "$package.packagePricePerHead",
          packageDuration: "$package.packageDuration",

          locationId: "$loc._id",
          locationName: "$loc.locationName",

          cityName: "$city.cityName",
          countryName: "$country.countryName",

          accomadationAddress: "$accom.accomadationAddress",

          activities: 1,
          gallery: 1, // ⭐ return gallery

          createdAt: 1,
          _id: 0
        }
      }

    ]);

    res.json({ data });

  } catch (err) {
    res.status(500).json({ message: err.message });
  }
});

// UPDATE (photo optional)
app.put("/packageLocation/:id", upload.single("packageLocationPhoto"), async (req, res) => {
  try {
    const { packageLocationDetails, locationId } = req.body;

    if (!packageLocationDetails?.trim())
      return res.status(400).json({ message: "Details required" });
    if (!locationId) return res.status(400).json({ message: "Location required" });

    const update = {
      packageLocationDetails: packageLocationDetails.trim(),
      locationId,
    };

    if (req.file) update.packageLocationPhoto = `/uploads/${req.file.filename}`;

    const updated = await PackageLocation.findByIdAndUpdate(req.params.id, update, { new: true });
    if (!updated) return res.status(404).json({ message: "Not found" });

    res.json({ message: "Package location updated" });
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
});

// DELETE
app.delete("/packageLocation/:id", async (req, res) => {
  try {
    const deleted = await PackageLocation.findByIdAndDelete(req.params.id);
    if (!deleted) return res.status(404).json({ message: "Not found" });
    res.json({ message: "Package location deleted" });
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
});


// -------------------- Schemas & Models of accomadation --------------------
const accomadationSchema = new mongoose.Schema(
  {
    accomadationAddress: { type: String, required: true, trim: true },
    locationId: { type: mongoose.Schema.Types.ObjectId, ref: "Location", required: true },
    packageId: { type: mongoose.Schema.Types.ObjectId, ref: "Package", required: true },
  },
  { collection: "Accomadation", timestamps: true }
);

const Accomadation = mongoose.model("Accomadation", accomadationSchema);

app.get("/accomadationByPackage/:packageId", async (req, res) => {
  try {
    const { packageId } = req.params;

    const data = await Accomadation.aggregate([
      { $match: { packageId: new mongoose.Types.ObjectId(packageId) } },

      { $lookup: { from: "location", localField: "locationId", foreignField: "_id", as: "loc" } },
      { $unwind: "$loc" },

      { $lookup: { from: "City", localField: "loc.cityId", foreignField: "_id", as: "city" } },
      { $unwind: "$city" },

      { $lookup: { from: "Country", localField: "city.countryId", foreignField: "_id", as: "country" } },
      { $unwind: "$country" },

      { $lookup: { from: "Accomadation", localField: "loc.accomadationId", foreignField: "_id", as: "accomadation" } },
      { $unwind: "$accomadation" },

      {
        $project: {
          accomadationId: "$_id",
          accomadationAddress: 1,

          packageId: 1,

          locationId: "$loc._id",
          locationName: "$loc.locationName",

          cityId: "$city._id",
          cityName: "$city.cityName",

          countryId: "$country._id",
          countryName: "$country.countryName",

          accomadationId: "$accomadation._id",
          accomadationAddress: "$accomadation.accomadationAddress",

          createdAt: 1,
          _id: 0,
        },
      },
      { $sort: { createdAt: -1 } },
    ]);

    res.json({ data });
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
});



app.post("/accomadation", async (req, res) => {
  try {
    const { accomadationAddress, locationId, packageId } = req.body;

    if (!accomadationAddress?.trim())
      return res.status(400).json({ message: "Address required" });
    if (!locationId) return res.status(400).json({ message: "Location required" });
    if (!packageId) return res.status(400).json({ message: "Package required" });

    await Accomadation.create({
      accomadationAddress: accomadationAddress.trim(),
      locationId,
      packageId,
    });

    res.json({ message: "Accomadation inserted" });
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
});



app.put("/accomadation/:id", async (req, res) => {
  try {
    const { accomadationAddress, locationId } = req.body;

    if (!accomadationAddress?.trim())
      return res.status(400).json({ message: "Address required" });
    if (!locationId) return res.status(400).json({ message: "Location required" });

    const updated = await Accomadation.findByIdAndUpdate(
      req.params.id,
      { accomadationAddress: accomadationAddress.trim(), locationId },
      { new: true }
    );

    if (!updated) return res.status(404).json({ message: "Not found" });

    res.json({ message: "Accomadation updated" });
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
});


app.delete("/accomadation/:id", async (req, res) => {
  try {
    const deleted = await Accomadation.findByIdAndDelete(req.params.id);
    if (!deleted) return res.status(404).json({ message: "Not found" });
    res.json({ message: "Accomadation deleted" });
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
});

// -------------------- Schemas & Models of user --------------------
const userSchema = new mongoose.Schema(
  {
    userName: { type: String, required: true, trim: true },
    userEmail: { type: String, required: true, trim: true },
    userPassword: { type: String, required: true, trim: true },
    userAddress: { type: String, required: true, trim: true },
    userPhoto: { type: String, required: true, trim: true },
    userContact: { type: String, required: true, trim: true },
  },
  { collection: "User", timestamps: true }
);

const User = mongoose.model("User", userSchema);


app.post("/user", upload.single("userPhoto"), async (req, res) => {
  try {
    console.log(req.body);

    const name = req.body.userName;
    const email = req.body.userEmail;
    const password = req.body.userPassword;
    const address = req.body.userAddress;
    const contact = req.body.userContact;

    const photo = req.file ? `/uploads/${req.file.filename}` : "";

    const newUser = await User.create({
      userName: name,
      userEmail: email,
      userPassword: password,
      userAddress: address,
      userPhoto: photo,
      userContact: contact
    });

    res.status(201).json({
      success: true,
      message: "User Registered Successfully",
      data: newUser
    });

  } catch (err) {
    console.log(err);

    res.status(500).json({
      success: false,
      message: "User Registration Failed",
      error: err.message
    });
  }
});



app.get("/userById/:id", async (req, res) => {
  try {
    const data = await User.findById(req.params.id);
    res.send({ data: data });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});


app.put("/userPassword/:id", async (req, res) => {
  const { oldPassword, newPassword } = req.body;
  const user = await User.findOne({ _id: req.params.id, userPassword: oldPassword });
  if (!user)
    return res.json({ message: "Old password is incorrect" });

  user.userPassword = newPassword;
  await user.save();
  res.json({ message: "Password changed successfully" });
});




app.put("/editProfile/:id", async (req, res) => {
  const { userName, userEmail, userContact } = req.body;
  const user = await User.findById(req.params.id);
  if (!user)
    return res.json({ message: "Failed" });

  user.userName = userName;
  user.userEmail = userEmail;
  user.userContact = userContact;
  await user.save();
  res.json({ message: "Profile edited Succesfully" });
});

const bookingSchema = new mongoose.Schema(
  {
    bookingDate: { type: String, required: true, trim: true },
    bookingToDate: { type: String, required: true, trim: true },
    bookingCount: { type: Number, required: true },
    bookingTotalPrice: { type: Number, required: true },
    bookingStatus: { type: Number, default: 0 },

    userId: { type: mongoose.Schema.Types.ObjectId, ref: "User", required: true },
    packageId: { type: mongoose.Schema.Types.ObjectId, ref: "Package", required: true }

  },
  { collection: "Booking", timestamps: true }
);

const Booking = mongoose.model("Booking", bookingSchema);
app.post("/addBooking", async (req, res) => {
  try {

    const { userId, packageId, toDate, count } = req.body;

    const packageData = await Package.findById(packageId);

    const totalPrice = packageData.packagePricePerHead * count;

    const booking = new Booking({
      bookingDate: new Date(),
      bookingToDate: toDate,
      bookingCount: count,
      bookingTotalPrice: totalPrice,
      bookingStatus: 1,
      userId,
      packageId
    });

    await booking.save();

    // get user email
    const user = await User.findById(userId);

    const content = `
      <h2>Booking Confirmation</h2>
      <p>Your booking has been created successfully.</p>
      <p><b>Travel Date:</b> ${toDate}</p>
      <p><b>Number of People:</b> ${count}</p>
      <p><b>Total Price:</b> ₹${totalPrice}</p>
      <p>Please complete the payment to confirm your booking.</p>
    `;

    sendEmail(user.userEmail, content);

    res.json({
      message: "Booking created",
      bookingId: booking._id
    });

  } catch (err) {
    res.status(500).json({ message: err.message });
  }
});

app.get("/booking/:id", async (req, res) => {

  const data = await Booking.findById(req.params.id)
    .populate("packageId");

  res.json({ data });

});


app.put("/booking/payment/:id", async (req, res) => {

  const booking = await Booking.findByIdAndUpdate(
    req.params.id,
    { bookingStatus: 2 },
    { new: true }
  )
    .populate("userId")
    .populate("packageId");

  const advance = booking.bookingTotalPrice * 0.1;

  const content = `
    <h2>Payment Successful</h2>
    <p>Your advance payment has been received.</p>
    <p><b>Package:</b> ${booking.packageId.packageName}</p>
    <p><b>Advance Paid:</b> ₹${advance}</p>
    <p>Your booking is now confirmed.</p>
  `;

  sendEmail(booking.userId.userEmail, content);

  res.json({
    message: "Payment completed"
  });

});
app.put("/booking/cancel/:id", async (req, res) => {

  try {

    const booking = await Booking.findByIdAndUpdate(
      req.params.id,
      { bookingStatus: 3 },
      { new: true }
    )
      .populate("userId")
      .populate("packageId");

    const content = `
      <h2>Booking Cancelled</h2>
      <p>Your booking has been cancelled.</p>
      <p><b>Package:</b> ${booking.packageId.packageName}</p>
      <p>If payment was made, refund will be processed soon.</p>
    `;

    sendEmail(booking.userId.userEmail, content);

    res.json({
      message: "Booking Cancelled"
    });

  } catch (err) {

    res.status(500).json({ message: err.message });

  }

});
// -------------------- Schemas & Models of packagedocument --------------------
const packageDocumentSchema = new mongoose.Schema(
  {
    packageDocumentDayCount: { type: String, required: true, trim: true },
    accomadationId: { type: String, required: true, trim: true },
    packageId: { type: mongoose.Schema.Types.ObjectId, ref: "Package", required: true },
  },
  { collection: "PackageDocument", timestamps: true }
);

const PackageDocument = mongoose.model("PackageDocument", packageDocumentSchema);


app.post("/packagedocument", async (req, res) => {
  try {
    console.log(req.body);
    let packdoccount = req.body.packageDocumentDayCount
    let accId = req.body.accomadationId
    let packId = req.body.packageId
    await PackageDocument.create({ packageDocumentDayCount: packdoccount, accomadationId: accId, packageId: packId });
    res.send({ "packageDocumentDayCount": packdoccount, "accomadationId": accId, "packageId": packId })
  }
  catch (err) {
    res.status(500).json({ error: err.message });
  }
});

// -------------------- Schemas & Models of packageSubDoc --------------------
const packageSubDocSchema = new mongoose.Schema(
  {
    packageSubDocOrder: { type: String, required: true, trim: true },
    locationId: { type: mongoose.Schema.Types.ObjectId, ref: "Location", required: true },
  },
  { collection: "PackageSubDoc", timestamps: true }
);

const PackageSubDoc = mongoose.model("PackageSubDoc", packageSubDocSchema);


app.post("/packagesubdoc", async (req, res) => {
  try {
    console.log(req.body);
    let packsuborder = req.body.packageSubDocOrder
    let locId = req.body.locationId
    await PackageSubDoc.create({ packageSubDocOrder: packsuborder, locationId: locId });
    res.send({ "packageSubDocOrder": packsuborder, "locationId": locId })
  }
  catch (err) {
    res.status(500).json({ error: err.message });
  }
});

// -------------------- Schemas & Models of activity --------------------
const activitySchema = new mongoose.Schema(
  {
    activityName: { type: String, required: true, trim: true },
    activityDetails: { type: String, required: true, trim: true },
    activityPhoto: { type: String, required: true, trim: true },
    locationId: { type: mongoose.Schema.Types.ObjectId, ref: "Location", required: true },
  },
  { collection: "Activity", timestamps: true }
);

const Activity = mongoose.model("Activity", activitySchema);


app.post("/activity", upload.single("activityPhoto"), async (req, res) => {
  try {

    const { activityName, activityDetails, locationId } = req.body;

    const data = new Activity({
      activityName,
      activityDetails,
      activityPhoto: "/uploads/activity/" + req.file.filename,
      locationId,
    });

    await data.save();

    res.json({
      message: "Activity created",
      data,
    });

  } catch (err) {
    res.status(500).json({ message: err.message });
  }
});


app.get("/activityByLocation/:locationId", async (req, res) => {
  try {

    const data = await Activity.find({
      locationId: req.params.locationId
    });

    res.json({ data });

  } catch (err) {
    res.status(500).json({ message: err.message });
  }
});


app.put("/activity/:id", upload.single("activityPhoto"), async (req, res) => {
  try {

    const updateData = {
      activityName: req.body.activityName,
      activityDetails: req.body.activityDetails,
    };

    if (req.file) {
      updateData.activityPhoto = "/uploads/activity/" + req.file.filename;
    }

    const data = await Activity.findByIdAndUpdate(
      req.params.id,
      updateData,
      { new: true }
    );

    res.json({
      message: "Activity updated",
      data,
    });

  } catch (err) {
    res.status(500).json({ message: err.message });
  }
});



app.delete("/activity/:id", async (req, res) => {
  try {

    await Activity.findByIdAndDelete(req.params.id);

    res.json({
      message: "Activity deleted"
    });

  } catch (err) {
    res.status(500).json({ message: err.message });
  }
});





// -------------------- Schemas & Models of packageDocactivity --------------------
const PackageDocActivitySchema = new mongoose.Schema(
  {
    activityId: { type: mongoose.Schema.Types.ObjectId, ref: "Activity", required: true },
    packageDocumentId: { type: mongoose.Schema.Types.ObjectId, ref: "packageDocument", required: true },
  },
  { collection: "PackageDocActivity", timestamps: true }
);

const PackageDocActivity = mongoose.model("PackageDocActivity", PackageDocActivitySchema);

app.post("/packagedocactivity", async (req, res) => {
  try {
    console.log(req.body);
    let actId = req.body.activityId
    let packdocId = req.body.packageDocumentId
    await PackageDocActivity.create({ activityId: actId, packageDocumentId: packdocId });
    res.send({ "activityId": actId, "packageDocumentId": packdocId })
  }
  catch (err) {
    res.status(500).json({ error: err.message });
  }
});


// -------------------- Schemas & Models of hiddenspot --------------------
const hiddenspotSchema = new mongoose.Schema(
  {
    hiddenspotTitle: { type: String, required: true, trim: true },
    hiddenspotDescription: { type: String, required: true, trim: true },
    hiddenspotAddress: { type: String, required: true, trim: true },
    hiddenspotPin: { type: String, required: true, trim: true },
    hiddenspotLatitude: { type: String, required: true, trim: true },
    hiddenspotLongitude: { type: String, required: true, trim: true },
    hiddenspotStatus: { type: Number, required: true, trim: true, default: 0 },
    hiddenspotUser: { type: String, required: true, trim: true },
    hiddenspotLink: { type: String, required: true, trim: true },
  },
  { collection: "HiddenSpot", timestamps: true }
);

const HiddenSpot = mongoose.model("HiddenSpot", hiddenspotSchema);


app.post("/addHiddenSpot", async (req, res) => {
  try {

    const spot = new HiddenSpot({
      ...req.body,
      hiddenspotStatus: 0
    });

    await spot.save();

    res.json({
      message: "Hidden Spot Submitted (Waiting for Admin Approval)"
    });

  } catch (err) {
    res.status(500).json({ message: err.message });
  }
});



app.get("/hiddenSpot", async (req, res) => {
  try {

    const data = await HiddenSpot.find().sort({ createdAt: -1 });

    res.json({ data });

  } catch (err) {
    res.status(500).json({ message: err.message });
  }
});


app.delete("/deleteHiddenSpot/:id", async (req, res) => {
  try {

    await HiddenSpot.findByIdAndDelete(req.params.id);

    res.json({ message: "Hidden Spot Deleted" });

  } catch (err) {
    res.status(500).json({ message: err.message });
  }
});



app.put("/acceptHiddenSpot/:id", async (req, res) => {
  try {

    await HiddenSpot.findByIdAndUpdate(req.params.id, {
      hiddenspotStatus: 1
    });

    res.json({ message: "Hidden Spot Accepted" });

  } catch (err) {
    res.status(500).json({ message: err.message });
  }
});


app.put("/rejectHiddenSpot/:id", async (req, res) => {
  try {

    await HiddenSpot.findByIdAndUpdate(req.params.id, {
      hiddenspotStatus: 2
    });

    res.json({ message: "Hidden Spot Rejected" });

  } catch (err) {
    res.status(500).json({ message: err.message });
  }
});

app.get("/adminHiddenSpots", async (req, res) => {
  const data = await HiddenSpot.find().sort({ createdAt: -1 });
  res.json({ data });
});

app.get("/userHiddenSpots", async (req, res) => {
  try {

    const data = await HiddenSpot.find({
      hiddenspotStatus: 1
    }).sort({ createdAt: -1 });

    res.json({ data });

  } catch (err) {
    res.status(500).json({ message: err.message });
  }
});
function getDistance(lat1, lon1, lat2, lon2) {

  lat1 = Number(lat1)
  lon1 = Number(lon1)
  lat2 = Number(lat2)
  lon2 = Number(lon2)

  const R = 6371;

  const dLat = (lat2 - lat1) * Math.PI / 180;
  const dLon = (lon2 - lon1) * Math.PI / 180;

  const a =
    Math.sin(dLat / 2) * Math.sin(dLat / 2) +
    Math.cos(lat1 * Math.PI / 180) *
    Math.cos(lat2 * Math.PI / 180) *
    Math.sin(dLon / 2) *
    Math.sin(dLon / 2);

  const c = 2 * Math.atan2(Math.sqrt(a), Math.sqrt(1 - a));

  return R * c;
}
app.get("/hiddenSpotRadius", async (req, res) => {
  try {

    const lat = parseFloat(req.query.lat);
    const lng = parseFloat(req.query.lng);
    const radius = parseFloat(req.query.radius);

    const spots = await HiddenSpot.find({
      hiddenspotStatus: 1
    });

    const result = spots.filter((spot) => {

      const distance = getDistance(
        lat,
        lng,
        parseFloat(spot.hiddenspotLatitude),
        parseFloat(spot.hiddenspotLongitude)
      );

      return distance <= radius;

    });

    res.json({ data: result });

  } catch (err) {
    res.status(500).json({ message: err.message });
  }
});


// -------------------- Schemas & Models of review --------------------
const reviewSchema = new mongoose.Schema(
  {
    reviewDescription: { type: String, required: true, trim: true },
    reviewCount: { type: String, required: true, trim: true },

    packageId: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "Package",
      default: null
    },

    hiddenspotId: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "HiddenSpot",
      default: null
    },

    userId: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "User",
      required: true
    },
  },
  { collection: "Review", timestamps: true }
);

const Review = mongoose.model("Review", reviewSchema);
app.post("/review", async (req, res) => {

  try {

    const {
      reviewDescription,
      reviewCount,
      packageId,
      hiddenspotId,
      userId
    } = req.body;

    const data = new Review({
      reviewDescription,
      reviewCount,
      packageId,
      hiddenspotId,
      userId
    });

    await data.save();

    res.json({
      message: "Review added",
      data
    });

  } catch (err) {

    res.status(500).json({ message: err.message });

  }

});

app.get("/review/package/:packageId", async (req, res) => {

  const data = await Review.find({
    packageId: req.params.packageId
  }).populate("userId", "userName");

  res.json({ data });

});

app.get("/review/hiddenspot/:hiddenspotId", async (req, res) => {

  const data = await Review.find({
    hiddenspotId: req.params.hiddenspotId
  }).populate("userId", "userName");

  res.json({ data });

});





// -------------------- Schemas & Models of complaint --------------------
const complaintSchema = new mongoose.Schema(
  {
    complaintTitle: { type: String, required: true, trim: true },
    complaintContent: { type: String, required: true, trim: true },

    complaintReply: {
      type: String,
      default: ""
    },

    complaintStatus: {
      type: String,
      default: "Pending"
    },

    userId: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "User",
      required: true
    },
  },
  { collection: "complaint", timestamps: true }
);
const Complaint = mongoose.model("Complaint", complaintSchema);



app.post("/complaint", async (req, res) => {
  try {

    const { complaintTitle, complaintContent, userId } = req.body;

    const data = new Complaint({
      complaintTitle,
      complaintContent,
      userId
    });

    await data.save();

    res.json({
      message: "Complaint submitted",
      data
    });

  } catch (err) {
    console.log(err);
    res.status(500).json({ message: err.message });
  }
});

app.get("/complaint", async (req, res) => {
  try {

    const data = await Complaint.aggregate([

      {
        $lookup: {
          from: "User",
          localField: "userId",
          foreignField: "_id",
          as: "user"
        }
      },
      { $unwind: "$user" },

      {
        $project: {
          complaintTitle: 1,
          complaintContent: 1,
          complaintReply: 1,
          complaintStatus: 1,

          userName: "$user.userName",
          userEmail: "$user.userEmail",

          createdAt: 1
        }
      }

    ]);

    res.json({ data });

  } catch (err) {
    res.status(500).json({ message: err.message });
  }
});


app.put("/complaint/reply/:id", async (req, res) => {

  try {

    const { reply } = req.body;

    await Complaint.findByIdAndUpdate(
      req.params.id,
      {
        complaintReply: reply,
        complaintStatus: "Replied"
      }
    );

    res.json({ message: "Reply sent successfully" });

  } catch (err) {
    res.status(500).json({ message: err.message });
  }

});


app.get("/complaint/user/:id", async (req, res) => {

  try {

    const data = await Complaint.find({
      userId: req.params.id
    });

    res.json({ data });

  } catch (err) {

    res.status(500).json({ message: err.message });

  }

});
app.put("/complaint/reply/:id", async (req, res) => {

  try {

    const { reply } = req.body;

    await Complaint.findByIdAndUpdate(
      req.params.id,
      {
        complaintReply: reply,
        complaintStatus: "Replied"
      }
    );

    res.json({
      message: "Reply sent"
    });

  } catch (err) {

    res.status(500).json({ message: err.message });

  }

});

//Login

app.post("/Login", async (req, res) => {
  const { email, password } = req.body;

  const admin = await Admin.findOne({ adminEmail: email, adminPassword: password });
  if (admin) {
    return res.send({
      role: "admin",
      id: admin._id,
      name: admin.adminName,
      message: "Login successful",
    });
  }
  const user = await User.findOne({ userEmail: email, userPassword: password });
  if (user) {
    return res.send({
      role: "user",
      id: user._id,
      name: user.userName,
      message: "Login successful",
    });
  }
  return res.status(401).json({ message: "Invalid email or password" });
});


// GET booking by user
app.get("/myBooking/:userId", async (req, res) => {
  try {

    const { userId } = req.params;

    const data = await Booking.aggregate([
      {
        $match: {
          userId: new mongoose.Types.ObjectId(userId)
        }
      },

      {
        $lookup: {
          from: "Package",
          localField: "packageId",
          foreignField: "_id",
          as: "package"
        }
      },
      { $unwind: "$package" },

      {
        $project: {
          bookingId: "$_id",
          bookingDate: 1,
          bookingToDate: 1,
          bookingCount: 1,
          bookingTotalPrice: 1,
          bookingStatus: 1,

          packageName: "$package.packageName",
          packageId: "$package._id",
          packagePhoto: "$package.packagePhoto",
          packageDuration: "$package.packageDuration",
          packagePricePerHead: "$package.packagePricePerHead",

          createdAt: 1,
          _id: 0
        }
      },

      { $sort: { createdAt: -1 } }
    ]);

    res.json({ data });

  } catch (err) {
    res.status(500).json({ message: err.message });
  }
});


app.get("/booking", async (req, res) => {
  try {

    const data = await Booking.aggregate([

      {
        $lookup: {
          from: "User",
          localField: "userId",
          foreignField: "_id",
          as: "user"
        }
      },
      { $unwind: "$user" },

      {
        $lookup: {
          from: "Package",
          localField: "packageId",
          foreignField: "_id",
          as: "package"
        }
      },
      { $unwind: "$package" },

      {
        $project: {

          bookingDate: 1,
          bookingToDate: 1,
          bookingCount: 1,
          bookingTotalPrice: 1,
          bookingStatus: 1,

          userName: "$user.userName",
          userEmail: "$user.userEmail",

          packageName: "$package.packageName",

          createdAt: 1
        }
      }

    ]);

    res.json({ data });

  } catch (err) {

    res.status(500).json({ message: err.message });

  }
});


app.get("/user", async (req, res) => {
  try {

    const data = await User.find().sort({ createdAt: -1 });

    res.json({ data });

  } catch (err) {
    res.status(500).json({ message: err.message });
  }
});