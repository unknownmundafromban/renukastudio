PUT YOUR VIDEOS HERE
====================

Supported format: MP4 (H.264 codec recommended for best browser compatibility)
Recommended size: 1920 x 1080 px (Full HD)

File naming examples:
  wedding-film-1.mp4
  wedding-film-2.mp4
  prewedding-film-1.mp4
  birthday-film-1.mp4
  engagement-film-1.mp4

After adding videos, open script.js and:
1. Find videoItems array
2. Change the video: paths to match your file names
3. Change the thumbnail: paths to your thumbnail images (put thumbnails in images/ folder)
4. Set videoType: "local" for MP4 files
5. Change getThumbSrc() function to return item.thumbnail
6. Save and refresh browser

NOTE: Very large video files may load slowly.
      Consider compressing videos before uploading.
      Tools: HandBrake (free) or Adobe Premiere Pro
