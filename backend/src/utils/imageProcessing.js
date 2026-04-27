import sharp from 'sharp';

export const detectImageQuality = async (imageBuffer) => {
  try {
    const metadata = await sharp(imageBuffer).metadata();
    
    // Check if image is too blurry or too small
    const isSmall = metadata.width < 400 || metadata.height < 400;
    
    // Simple quality check based on dimensions
    // In production, use more sophisticated blur detection
    const quality = {
      width: metadata.width,
      height: metadata.height,
      isSmall,
      isBlurry: false, // Would need ML model for actual blur detection
      quality: isSmall ? 'low' : 'acceptable',
      warnings: []
    };

    if (isSmall) {
      quality.warnings.push('Image resolution is too small. Please provide a higher quality image.');
    }

    return quality;
  } catch (error) {
    return {
      quality: 'unknown',
      warnings: ['Could not analyze image quality'],
      error: error.message
    };
  }
};

export const optimizeImageForOCR = async (imageBuffer) => {
  try {
    const optimized = await sharp(imageBuffer)
      .greyscale()
      .normalize()
      .toBuffer();
    
    return optimized;
  } catch (error) {
    console.error('Image optimization error:', error);
    return imageBuffer; // Return original if optimization fails
  }
};
