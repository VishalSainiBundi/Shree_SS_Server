function generateUniqueImageName(originalName) {
  const ext = originalName.substring(originalName.lastIndexOf("."));
  return `img_${Date.now()}_${Math.random().toString(36).substring(2, 8)}${ext}`;
}

module.exports= generateUniqueImageName