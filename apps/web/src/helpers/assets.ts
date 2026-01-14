const ASSETS_BASE_URL =
  process.env.NEXT_PUBLIC_DEVOPNESS_URL_ASSETS || 'https://assets.devopness.com'

/**
 * Get URL for the given asset on Devopness' CDN.
 * @param {String} assetPath - Asset path relative to CDN root.
 */
function getAssetURLFor(assetPath: string) {
  return `${ASSETS_BASE_URL}/${assetPath}`
}

/**
 * Get URL for the given image asset on Devopness' CDN.
 * @param {String} imageAssetPath - Image asset path relative to CDN /images/ path.
 */
function getImageAssetURLFor(imageAssetPath: string) {
  return getAssetURLFor(`images/${imageAssetPath}`)
}

/**
 * Get URL for the given video asset on Devopness' CDN.
 * @param {String} videoAssetPath - Video asset path relative to CDN /videos/ path.
 */
function getVideoAssetURLFor(videoAssetPath: string) {
  return getAssetURLFor(`videos/${videoAssetPath}`)
}

export { getAssetURLFor, getImageAssetURLFor, getVideoAssetURLFor }
