const fileUpload = require('express-fileupload');

const ALLOWED_EXTENSIONS = [
  'js', 'jsx', 'ts', 'tsx', 'py', 'java', 
  'cpp', 'c', 'go', 'rb', 'php', 'cs', 'swift'
];

const MAX_FILE_SIZE = 5 * 1024 * 1024; // 5MB

const fileUploadMiddleware = fileUpload({
  limits: { fileSize: MAX_FILE_SIZE },
  abortOnLimit: true,
  responseOnLimit: 'File size exceeds 5MB limit',
});

const validateFile = (req, res, next) => {
  if (!req.files || !req.files.codeFile) {
    return next();
  }

  const file = req.files.codeFile;
  const extension = file.name.split('.').pop().toLowerCase();

  if (!ALLOWED_EXTENSIONS.includes(extension)) {
    return res.status(400).json({
      success: false,
      error: `File type .${extension} is not supported`,
      allowedTypes: ALLOWED_EXTENSIONS,
    });
  }

  next();
};

module.exports = { fileUploadMiddleware, validateFile };
