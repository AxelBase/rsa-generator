// src/lib/rsa-generator.js
// All Web Crypto + PEM conversion lives here. Nothing else in the project touches crypto.subtle.

const arrayBufferToBase64 = (buffer) => {
	const bytes = new Uint8Array(buffer);
	let binary = '';
	for (let i = 0; i < bytes.byteLength; i++) {
		binary += String.fromCharCode(bytes[i]);
	}
	return btoa(binary);
};

export async function generateRsaKeyPair(bits = 2048) {
	const keyPair = await crypto.subtle.generateKey(
		{
			name: 'RSA-OAEP',
			modulusLength: bits,
			publicExponent: new Uint8Array([0x01, 0x00, 0x01]),
			hash: 'SHA-256'
		},
		true,
		['encrypt', 'decrypt']
	);

	// Private key → PKCS#8
	const privateKey = await crypto.subtle.exportKey('pkcs8', keyPair.privateKey);
	const privateBase64 = arrayBufferToBase64(privateKey);
	const privatePem = `-----BEGIN PRIVATE KEY-----\n${privateBase64.match(/.{1,64}/g).join('\n')}\n-----END PRIVATE KEY-----`;

	// Public key → SubjectPublicKeyInfo (SPKI)
	const publicKey = await crypto.subtle.exportKey('spki', keyPair.publicKey);
	const publicBase64 = arrayBufferToBase64(publicKey);
	const publicPem = `-----BEGIN PUBLIC KEY-----\n${publicBase64.match(/.{1,64}/g).join('\n')}\n-----END PUBLIC KEY-----`;

	return { privatePem, publicPem };
}