/**
 * FAKE test credential for the `leaked-secret-fake` fault. It is not, and
 * cannot be, a real credential: it was typed at random for squirrelscan's demo
 * store and has never been issued by any provider. It has the shape of a
 * Stripe live secret key (so squirrelscan's security/leaked-secrets rule flags
 * it), and is assembled from parts at request time so no contiguous copy sits
 * in this repository (GitHub push protection and other scanners would flag it).
 */
const PARTS = ["sk_", "live_", "Qm7vXk2p", "Rt9Ld4Nz", "Bw8YcHf3"] as const;

export const fakeSecretKey = (): string => PARTS.join("");

/** Inline config object, the way real leaks usually look. */
export const leakedConfigScript = (): string =>
  `window.__SHOP_CONFIG__ = { region: "au", paymentsKey: "${fakeSecretKey()}" };`;

/** Same value in a small JS asset (served by /_fault/shop-config.js only while the fault is on). */
export const leakedConfigAsset = (): string => `${leakedConfigScript()}\n`;

export const LEAK_PAGE_SLUG = "crunchy-peanut-butter";

/**
 * FAKE test token for the `inline-script-with-token` fault: GitHub personal access token shape
 * (ghp_ plus 30 random-looking characters plus the 6-character base62 CRC32 checksum GitHub
 * appends, which squirrelscan's rule validates), a different vendor from the Stripe-shaped key
 * above. The 30 characters were typed at random for this demo store and the token was never
 * issued by any provider: it is fake and must never be tested against any service. Assembled at
 * request time so no contiguous copy sits in the repository.
 */
const TOKEN_PARTS = ["ghp_", "Zk3Qx9Tv", "Lb7MrN2p", "Wc8YdH4f", "Gs1JuA", "0iOxU4"] as const;

export const fakeTokenValue = (): string => TOKEN_PARTS.join("");

export const inlineTokenScript = (): string =>
  `window.__DEPLOY_INFO__ = { env: "production", githubToken: "${fakeTokenValue()}" };`;

export const TOKEN_PAGE_PATH = "/contact";

/**
 * FAKE test credential for the `leaked-aws-key-fake` fault (retention alerts, phase 0, 2026-12-16):
 * the shape of an AWS access key id and secret access key, typed at random for this demo store and
 * never issued by AWS or anyone else. It must never be tested against any service. Assembled at
 * request time so no contiguous copy sits in the repository. A different secret type on a different
 * page from the Stripe and GitHub fakes, so an audit sees a never-before-seen critical leak.
 */
const AWS_ID_PARTS = ["AKIA", "QX7N", "M4TB", "Z9KD", "W2RF"] as const;
const AWS_SECRET_PARTS = ["vH8kQz2Lr0", "Tn5WpXc7Yd", "Fb3Mj9Gs4K", "eA6uRqNt1o"] as const;

export const fakeAwsKeyId = (): string => AWS_ID_PARTS.join("");
export const fakeAwsSecret = (): string => AWS_SECRET_PARTS.join("");

export const awsConfigScript = (): string =>
  `window.__UPLOAD_CONFIG__ = { bucket: "nutshop-uploads", region: "ap-southeast-2", accessKeyId: "${fakeAwsKeyId()}", secretAccessKey: "${fakeAwsSecret()}" };`;

/** Same value in a small JS asset (served by /_fault/upload-config.js only while the fault is on). */
export const awsConfigAsset = (): string => `${awsConfigScript()}\n`;

export const AWS_KEY_PAGE_PATH = "/about";

/**
 * A SECOND fake AWS-shaped key pair for the `leaked-aws-key-fake-2` fault (retention alerts loop v2,
 * 2026-12-17): different values on a different page, so an audit sees a NEW distinct critical leak
 * while the first one may still be open. Typed at random for this demo store, never issued by AWS or
 * anyone else; it must never be tested against any service. Assembled at request time from parts.
 */
const AWS2_ID_PARTS = ["AKIA", "R8PW", "J2LC", "V6HN", "T4QS"] as const;
const AWS2_SECRET_PARTS = ["Kp4Xz9Wm2Q", "Lr7Tb3Nv8Y", "Hc5Jd1Fs6G", "uE9oPq2Wk7"] as const;

export const fakeAwsKeyId2 = (): string => AWS2_ID_PARTS.join("");
export const fakeAwsSecret2 = (): string => AWS2_SECRET_PARTS.join("");

export const awsConfigScript2 = (): string =>
  `window.__MEDIA_CONFIG__ = { bucket: "nutshop-media", region: "us-east-1", accessKeyId: "${fakeAwsKeyId2()}", secretAccessKey: "${fakeAwsSecret2()}" };`;

/** Same value in a small JS asset (served by /_fault/media-config.js only while the fault is on). */
export const awsConfigAsset2 = (): string => `${awsConfigScript2()}\n`;

export const AWS_KEY_2_PAGE_PATH = "/shipping-and-returns";

/**
 * A THIRD fake AWS-shaped key pair for `leaked-aws-key-fake-3` (2026-12-17, verifies squirrelscan/repo#6049: a
 * new distinct secret on a site whose critical leaked-secret issue is already open must alert). Typed at random,
 * never issued by AWS or anyone else; never test it against any service. Assembled at request time from parts.
 */
const AWS3_ID_PARTS = ["AKIA", "M3VD", "K7XQ", "P9BT", "W5ZN"] as const;
const AWS3_SECRET_PARTS = ["Qw8Er4Ty6U", "iO2pA5sD9f", "Gh3Jk7Lz1X", "cV6bN0mR4e"] as const;

export const fakeAwsKeyId3 = (): string => AWS3_ID_PARTS.join("");
export const fakeAwsSecret3 = (): string => AWS3_SECRET_PARTS.join("");

export const awsConfigScript3 = (): string =>
  `window.__ANALYTICS_EXPORT__ = { bucket: "nutshop-exports", region: "eu-west-1", accessKeyId: "${fakeAwsKeyId3()}", secretAccessKey: "${fakeAwsSecret3()}" };`;

export const AWS_KEY_3_PAGE_PATH = "/privacy";
