const BASE_URL = process.env.ASSETS_BASE_URL || 'https://assets.devopness.com'

/**
 * Get URL for the given asset on Devopness' CDN.
 * @param {String} assetPath - Asset path relative to CDN root.
 */
export function getAssetURLFor(assetPath: string) {
  return `${BASE_URL}/${assetPath}`
}

/**
 * Get URL for the given image asset on Devopness' CDN.
 * @param {String} imageAssetPath - Image asset path relative to CDN /images/ path.
 */
export function getImageAssetURLFor(imageAssetPath: string) {
  return getAssetURLFor(`images/${imageAssetPath}`)
}

/**
 * Get URL for the given video asset on Devopness' CDN.
 * @param {String} videoAssetPath - Video asset path relative to CDN /videos/ path.
 */
export function getVideoAssetURLFor(videoAssetPath: string) {
  return getAssetURLFor(`videos/${videoAssetPath}`)
}
