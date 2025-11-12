const multer = require('multer');

// Define storage
const storage = multer.diskStorage({
  destination: (req, file, cb) => {
    cb(null, 'uploads/'); // ✅ Corrected 'cd' → 'cb'
  },
  filename: (req, file, cb) => {
    // ✅ Create a unique filename
    cb(null, Date.now() + '-' + file.originalname);
  }
});

// ✅ File filter to restrict file types
const fileFilter = (req, file, cb) => {
  const allowedTypes = ['image/jpeg', 'image/png', 'image/jpg'];
  if (allowedTypes.includes(file.mimetype)) {
    cb(null, true);
  } else {
    cb(new Error('Only .jpeg, .jpg and .png formats are allowed'), false);
  }
};

// ✅ Initialize multer
const upload = multer({
  storage,
  fileFilter
});

module.exports = upload;
