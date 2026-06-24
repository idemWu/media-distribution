/**
 * Douyin (抖音) platform integration — Phase 2.
 *
 * Flow: OAuth authorize → upload video via open API → create publish.
 * Docs: https://developer.open-douyin.com/
 *
 * Requires: mobile app registered on Douyin Open Platform with
 * video publish capability + user access_token from OAuth.
 */

export const DOUYIN_PLATFORM = 'douyin' as const;

// TODO: implement OAuth + direct upload in Phase 2
