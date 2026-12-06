/* SPDX-License-Identifier: GPL-3.0-or-later */

export interface ComixKeyConfig {
    version: string
    key: string
    sep?: string
    prefix?: string
    updated_at?: number
}

const DEFAULT_KEY_B64 = '9eIMzjWX/IPJ7mPEzMFSD3odmpSEKpEiAJhXF0by55Mar0Mq/JLfFNx4JLRGwdAfFJZhV77jPp8wHS9j4Dnap0itSsf4L4d0QR8e37rvQc+6llI/a2LyFPgOP9KznAjTWYW3k95KiiMcOx0qiHHuL/BFwdW8aWSOMN/Guf7P8CpDrhW+/H1uwwswVewVe7HSFbc7md7nZrzRCjPGQP0Z6d75a+axx6seeaxZ960XD/MfrYy8fbFyIhcZ4QfaYTPheBskQr3a82ILjZ8zr3/O7vGiJ8i+1FLXfr9A3S0uoZjJTzCredAXA7G29GiCwL2FIu3s3eqAJoAAAWVYGYdGhYkCJ8h7hlP1if1Md2r3PKxFand54BnXYozZQDiBbbKOPhr3elA6CAXFoXCX5LJjw6zrQhZdI8oP/zwuGCx9mBeVjTH19s10YJEsaCT9u1WfVSvUQFqY0Cfb2kV1rqMWZZCYpDLZEeZvqHWS3lPVTNeVfJIYMCUgmzSGNtYqIPaS4egGrOnnuufzb6LOV7vt7TL3YbLl7iAlxR/5IozWbzqvOE1K7BjoB1rk4DzoCpyUhQsPhE0pu7tRuvqGVlV34EwFT7he2j5jmeI52d7t/UwpUGUDjw631htS2ALwjEc6Y63h+cuRNuLqIPY5j4kuSfGvP1HRhBUw54ku3k/HOYvr5y3B/u9c5HnVqAcNu9uCYhVEcUG1q3qsT6UPhg7LvCMEO7oXGd9NSUynWGJa3vegxz/vK9MONqtWGYTgDplXaOvd0J/+eeVTwKknmzNfg1LhPAgA7eHdKQ3cLgg7nhfe6voTwTtSSRl0kOqszDMcx7QvDEO+cH/RzpznICdIIHeqWGCuGk4/kw8PDIiU3ZdhEFv0Wb7BhQQamePhx+7Xss3NmzyCFs9PAolT1B7mcOvfiDrLvet8CkttuavEMCe3xgFrDux+InFIFkTr4JfVF36bkwPHq/wCudcyJPAZdaCw/ex++fSucOQC567aUEL/YWzQg7AKU5tXfBMOYb64JvcQs7yj6BiNwY/cIdAZBA2LwLxkX7yoHPQmzlZwCVcQOCdUKW0+qDBzD2jfTt9/HUl0YT3cVi/hL1nFFD8I3I1oSd+SE0pf6f5Jih5uNdZ7f5JLEifIcKJs1VuseR/g0cY8cJdEiJGWcTeUCBlNJYneLX1I6YWocLzQb/b229L+NWLBkz0m69iGQKP9kiqvfyIKiWPaPJ0Z3xbMHgCr66mrZm0uJIR2x/SOcMNhvN/7Eguu04mxGSGkbjuB2E9JurZVlHPP8OU6QLj+90IkaKtlDj+vZ6qDGSmLEWt4Ela95j4F0tzuoEWBlYPzxP07dN/EfQN4rKb+/2uRiCha+R9pEvn2JnLdkcns4KK+W/uSjCNIXeodkOw4nqM1BjajiIA9WuivNalYWcZGbbj50OwkeG3Ho+0wMRwS9SzwqzE='
const DEFAULT_VERSION = '6ew'
const DEFAULT_SEP = '~'
const DEFAULT_PREFIX = 'z|'
const DEFAULT_UPDATED_AT = 1796567813763
const Fj = 1024
const Hj = new Uint32Array([
    1116352408, 1899447441, 3049323471, 3921009573, 961987163, 1508970993, 2453635748, 2870763221,
    3624381080, 310598401, 607225278, 1426881987, 1925078388, 2162078206, 2614888103, 3248222580,
    3835390401, 4022224774, 264347078, 604807628, 770255983, 1249150122, 1555081692, 1996064986,
    2554220882, 2821834349, 2952996808, 3210313671, 3336571891, 3584528711, 113926993, 338241895,
    666307205, 773529912, 1294757372, 1396182291, 1695183700, 1986661051, 2177026350, 2456956037,
    2730485921, 2820302411, 3259730800, 3345764771, 3516065817, 3600352804, 4094571909, 275423344,
    430227734, 506948616, 659060556, 883997877, 958139571, 1322822218, 1537002063, 1747873779,
    1955562222, 2024104815, 2227730452, 2361852424, 2428436474, 2756734187, 3204031479, 3329325298
])
const Nj = 'ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789-_'

// Pure base64 decoder: zero dependency on atob or Buffer
function base64ToUint8(b64: string): Uint8Array {
    const chars = 'ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789+/'
    const clean = b64.replace(/=+$/, '')
    const bytes: number[] = []
    let buffer = 0
    let bits = 0
    for (let i = 0; i < clean.length; i++) {
        const val = chars.indexOf(clean.charAt(i))
        if (val === -1) continue
        buffer = (buffer << 6) | val
        bits += 6
        if (bits >= 8) {
            bits -= 8
            bytes.push((buffer >> bits) & 0xff)
        }
    }
    return new Uint8Array(bytes)
}

let activeVersion: string = DEFAULT_VERSION
let activeKeyBytes: Uint8Array = base64ToUint8(DEFAULT_KEY_B64)
let activeSep: string = DEFAULT_SEP
let activePrefix: string = DEFAULT_PREFIX
let activeUpdatedAt: number = DEFAULT_UPDATED_AT

/**
 * Applies a signing key. Returns true when the config was adopted.
 *
 * A config older than the one already in use is rejected: when a gh-pages
 * deploy lags behind a rotation, the remote file is *stale*, and adopting it
 * would downgrade a newer bundled default and kill every request.
 */
export function updateComixKey(cfg: ComixKeyConfig): boolean {
    if (!cfg || !cfg.version || !cfg.key) return false
    const incoming = typeof cfg.updated_at === 'number' && cfg.updated_at > 0 ? cfg.updated_at : 0
    // No timestamp counts as stale: the sync script always writes updated_at,
    // so an unstamped remote file cannot be proven newer than the bundle.
    if (activeUpdatedAt > 0 && incoming < activeUpdatedAt) return false
    try {
        const decoded = base64ToUint8(cfg.key)
        if (decoded.length >= 1088) {
            activeVersion = cfg.version
            activeKeyBytes = decoded
            activeSep = typeof cfg.sep === 'string' && cfg.sep.length > 0 ? cfg.sep : '.'
            activePrefix = typeof cfg.prefix === 'string' ? cfg.prefix : ''
            if (incoming > 0) activeUpdatedAt = incoming
            return true
        }
    } catch (_) {}
    return false
}

export function getActiveVersion(): string {
    return activeVersion
}

export function getActiveUpdatedAt(): number {
    return activeUpdatedAt
}

function Ij(Z: number, n: number): number {
    return Z >>> n | Z << 32 - n
}

function Jj(Z: Uint32Array, U: Uint8Array, x: number): void {
    const E = new Uint32Array(64)
    for (let P = 0; P < 16; P++) {
        const R = x + 4 * P
        E[P] = U[R] << 24 | U[R + 1] << 16 | U[R + 2] << 8 | U[R + 3]
    }
    for (let o = 16; o < 64; o++) {
        const W = E[o - 15], M = Ij(W, 7) ^ Ij(W, 18) ^ W >>> 3, u = E[o - 2], y = Ij(u, 17) ^ Ij(u, 19) ^ u >>> 10
        E[o] = E[o - 16] + M + E[o - 7] + y | 0
    }
    let G = Z[0], D = Z[1], p = Z[2], B = Z[3], X = Z[4], r = Z[5], A = Z[6], I = Z[7]
    for (let N = 0; N < 64; N++) {
        const L = I + (Ij(X, 6) ^ Ij(X, 11) ^ Ij(X, 25)) + (X & r ^ ~X & A) + Hj[N] + E[N] | 0
        const t = (Ij(G, 2) ^ Ij(G, 13) ^ Ij(G, 22)) + (G & D ^ G & p ^ D & p) | 0
        I = A; A = r; r = X; X = B + L | 0; B = p; p = D; D = G; G = L + t | 0
    }
    Z[0] = Z[0] + G | 0; Z[1] = Z[1] + D | 0; Z[2] = Z[2] + p | 0; Z[3] = Z[3] + B | 0
    Z[4] = Z[4] + X | 0; Z[5] = Z[5] + r | 0; Z[6] = Z[6] + A | 0; Z[7] = Z[7] + I | 0
}

function Kj(Z: Uint32Array, n: Uint8Array, U: number): Uint8Array {
    const x = Uint32Array.from(Z)
    const E = U + n.length
    let G = n.length + 1
    for (; G % 64 != 56;) G++
    const D = new Uint8Array(G + 8)
    D.set(n)
    D[n.length] = 128
    const p = 8 * E, B = Math.floor(p / 4294967296), X = p >>> 0, r = D.length - 8
    D[r] = B >>> 24 & 255; D[r + 1] = B >>> 16 & 255; D[r + 2] = B >>> 8 & 255; D[r + 3] = 255 & B
    D[r + 4] = X >>> 24 & 255; D[r + 5] = X >>> 16 & 255; D[r + 6] = X >>> 8 & 255; D[r + 7] = 255 & X
    for (let I = 0; I < D.length; I += 64) Jj(x, D, I)
    const A = new Uint8Array(32)
    for (let P = 0; P < 8; P++) {
        A[4 * P] = x[P] >>> 24 & 255
        A[4 * P + 1] = x[P] >>> 16 & 255
        A[4 * P + 2] = x[P] >>> 8 & 255
        A[4 * P + 3] = 255 & x[P]
    }
    return A
}

function Lj(Z: Uint8Array, n: number): Uint32Array {
    const U = new Uint32Array(8)
    for (let x = 0; x < 8; x++) {
        const E = n + 4 * x
        U[x] = Z[E] << 24 | Z[E + 1] << 16 | Z[E + 2] << 8 | Z[E + 3]
    }
    return U
}

function stringToUtf8(str: string): Uint8Array {
    if (typeof TextEncoder !== 'undefined') {
        try {
            return (new TextEncoder()).encode(str)
        } catch (_) {}
    }
    const utf8: number[] = []
    for (let i = 0; i < str.length; i++) {
        let charcode = str.charCodeAt(i)
        if (charcode < 0x80) utf8.push(charcode)
        else if (charcode < 0x800) {
            utf8.push(0xc0 | (charcode >> 6), 0x80 | (charcode & 0x3f))
        } else if (charcode < 0xd800 || charcode >= 0xe000) {
            utf8.push(0xe0 | (charcode >> 12), 0x80 | ((charcode >> 6) & 0x3f), 0x80 | (charcode & 0x3f))
        } else {
            i++
            charcode = 0x10000 + (((charcode & 0x3ff) << 10) | (str.charCodeAt(i) & 0x3ff))
            utf8.push(0xf0 | (charcode >> 18), 0x80 | ((charcode >> 12) & 0x3f), 0x80 | ((charcode >> 6) & 0x3f), 0x80 | (charcode & 0x3f))
        }
    }
    return new Uint8Array(utf8)
}

function Wj(key: Uint8Array, path: string): string {
    const U = stringToUtf8(path)
    const x = Kj(Lj(key, 0), U, 64)
    const hash = Kj(Lj(key, 32), x, 64)
    let n = ''
    for (let i = 0; i < hash.length; i += 3) {
        const b0 = hash[i], b1 = hash[i + 1], b2 = hash[i + 2]
        n += Nj[b0 >> 2] + Nj[(3 & b0) << 4 | b1 >> 4]
        if (i + 1 < hash.length) n += Nj[(15 & b1) << 2 | b2 >> 6]
        if (i + 2 < hash.length) n += Nj[63 & b2]
    }
    return n.slice(0, 16)
}

export function signPath(path: string): string {
    return activeVersion + activeSep + Wj(activeKeyBytes, activePrefix + path)
}

function bytesToUtf8(bytes: Uint8Array): string {
    if (typeof TextDecoder !== 'undefined') {
        try {
            return new TextDecoder().decode(bytes)
        } catch (_) {}
    }
    let out = ''
    for (let i = 0; i < bytes.length; i++) {
        const b1 = bytes[i]
        if (b1 < 0x80) {
            out += String.fromCharCode(b1)
        } else if (b1 >= 0xc0 && b1 < 0xe0) {
            const b2 = bytes[++i]
            out += String.fromCharCode(((b1 & 0x1f) << 6) | (b2 & 0x3f))
        } else if (b1 >= 0xe0 && b1 < 0xf0) {
            const b2 = bytes[++i]
            const b3 = bytes[++i]
            out += String.fromCharCode(((b1 & 0x0f) << 12) | ((b2 & 0x3f) << 6) | (b3 & 0x3f))
        } else if (b1 >= 0xf0) {
            const b2 = bytes[++i]
            const b3 = bytes[++i]
            const b4 = bytes[++i]
            const cp = ((b1 & 0x07) << 18) | ((b2 & 0x3f) << 12) | ((b3 & 0x3f) << 6) | (b4 & 0x3f)
            out += String.fromCodePoint(cp)
        }
    }
    return out
}

// Pure-JS RFC 1951 raw DEFLATE decompressor for x-enc: 3 (zero Node/browser deps)
const LEN_BASE = [3, 4, 5, 6, 7, 8, 9, 10, 11, 13, 15, 17, 19, 23, 27, 31, 35, 43, 51, 59, 67, 83, 99, 115, 131, 163, 195, 227, 258]
const LEN_EXTRA = [0, 0, 0, 0, 0, 0, 0, 0, 1, 1, 1, 1, 2, 2, 2, 2, 3, 3, 3, 3, 4, 4, 4, 4, 5, 5, 5, 5, 0]
const DIST_BASE = [1, 2, 3, 4, 5, 7, 9, 13, 17, 25, 33, 49, 65, 97, 129, 193, 257, 385, 513, 769, 1025, 1537, 2049, 3073, 4097, 6145, 8193, 12289, 16385, 24577]
const DIST_EXTRA = [0, 0, 0, 0, 1, 1, 2, 2, 3, 3, 4, 4, 5, 5, 6, 6, 7, 7, 8, 8, 9, 9, 10, 10, 11, 11, 12, 12, 13, 13]
const CL_ORDER = [16, 17, 18, 0, 8, 7, 9, 6, 10, 5, 11, 4, 12, 3, 13, 2, 14, 1, 15]

interface HuffTable {
    counts: Int32Array
    symbols: Int32Array
}

function buildHuff(lengths: number[] | Uint8Array, numSyms: number): HuffTable {
    const counts = new Int32Array(16)
    for (let i = 0; i < numSyms; i++) counts[lengths[i]]++
    counts[0] = 0
    const offs = new Int32Array(16)
    for (let len = 1; len <= 15; len++) offs[len] = offs[len - 1] + counts[len - 1]
    const symbols = new Int32Array(numSyms)
    for (let sym = 0; sym < numSyms; sym++) {
        const len = lengths[sym]
        if (len !== 0) symbols[offs[len]++] = sym
    }
    return { counts, symbols }
}

const FIXED_LIT_TABLE: HuffTable = (() => {
    const lens = new Uint8Array(288)
    for (let i = 0; i <= 143; i++) lens[i] = 8
    for (let i = 144; i <= 255; i++) lens[i] = 9
    for (let i = 256; i <= 279; i++) lens[i] = 7
    for (let i = 280; i <= 287; i++) lens[i] = 8
    return buildHuff(lens, 288)
})()

const FIXED_DIST_TABLE: HuffTable = (() => {
    const lens = new Uint8Array(32).fill(5)
    return buildHuff(lens, 32)
})()

function inflateRaw(src: Uint8Array): Uint8Array {
    let bytePos = 0
    let bitBuf = 0
    let bitCount = 0

    const readBits = (n: number): number => {
        while (bitCount < n) {
            if (bytePos >= src.length) throw new Error('Unexpected end of deflate stream')
            bitBuf |= src[bytePos++] << bitCount
            bitCount += 8
        }
        const val = bitBuf & ((1 << n) - 1)
        bitBuf >>>= n
        bitCount -= n
        return val
    }

    const decodeSym = (t: HuffTable): number => {
        let code = 0
        let first = 0
        let index = 0
        for (let len = 1; len <= 15; len++) {
            code |= readBits(1)
            const count = t.counts[len]
            if (code - count < first) return t.symbols[index + (code - first)]
            index += count
            first = (first + count) << 1
            code <<= 1
        }
        throw new Error('Invalid Huffman code in deflate stream')
    }

    const out: number[] = []
    let bfinal = 0
    do {
        bfinal = readBits(1)
        const btype = readBits(2)
        if (btype === 0) {
            bitBuf = 0
            bitCount = 0
            const len = src[bytePos] | (src[bytePos + 1] << 8)
            const nlen = src[bytePos + 2] | (src[bytePos + 3] << 8)
            if ((len ^ 0xffff) !== nlen) throw new Error('Invalid stored block length')
            bytePos += 4
            for (let i = 0; i < len; i++) out.push(src[bytePos++])
        } else if (btype === 1 || btype === 2) {
            let litTable = FIXED_LIT_TABLE
            let distTable = FIXED_DIST_TABLE
            if (btype === 2) {
                const hlit = readBits(5) + 257
                const hdist = readBits(5) + 1
                const hclen = readBits(4) + 4
                const clLens = new Uint8Array(19)
                for (let i = 0; i < hclen; i++) clLens[CL_ORDER[i]] = readBits(3)
                const clTable = buildHuff(clLens, 19)
                const lens = new Uint8Array(hlit + hdist)
                let idx = 0
                while (idx < hlit + hdist) {
                    const sym = decodeSym(clTable)
                    if (sym < 16) {
                        lens[idx++] = sym
                    } else {
                        const prev = sym === 16 ? lens[idx - 1] : 0
                        const rep = sym === 16 ? readBits(2) + 3 : (sym === 17 ? readBits(3) + 3 : readBits(7) + 11)
                        for (let r = 0; r < rep; r++) lens[idx++] = prev
                    }
                }
                litTable = buildHuff(lens, hlit)
                distTable = buildHuff(lens.subarray(hlit), hdist)
            }
            for (;;) {
                const sym = decodeSym(litTable)
                if (sym < 256) {
                    out.push(sym)
                } else if (sym === 256) {
                    break
                } else {
                    const lIdx = sym - 257
                    const len = LEN_BASE[lIdx] + (LEN_EXTRA[lIdx] ? readBits(LEN_EXTRA[lIdx]) : 0)
                    const dIdx = decodeSym(distTable)
                    const dist = DIST_BASE[dIdx] + (DIST_EXTRA[dIdx] ? readBits(DIST_EXTRA[dIdx]) : 0)
                    for (let i = 0; i < len; i++) out.push(out[out.length - dist])
                }
            }
        } else {
            throw new Error('Invalid deflate block type')
        }
    } while (!bfinal)

    return new Uint8Array(out)
}

export function decryptBinaryPayload<T = any>(bytes: Uint8Array): T {
    if (!bytes || bytes.length < 3) throw new Error('Protected binary response is too short')
    const xOffset = ((bytes[0] << 8) | bytes[1]) % Fj
    const keySub = activeKeyBytes.subarray(64, 1088)
    const dec = new Uint8Array(bytes.length - 2)
    for (let i = 0; i < dec.length; i++) {
        dec[i] = bytes[2 + i] ^ keySub[(xOffset + i) % Fj]
    }
    const inflated = inflateRaw(dec)
    return JSON.parse(bytesToUtf8(inflated))
}

let Pj: Int8Array | null = null
export function decryptPayload<T = any>(encStr: string): T {
    if (null === Pj) {
        Pj = new Int8Array(256).fill(-1)
        for (let A = 0; A < 64; A++) Pj[Nj.charCodeAt(A)] = A
        Pj[43] = 62; Pj[47] = 63
    }
    const U = Pj
    const x = stringToUtf8(encStr)
    const E = new Uint8Array(9 + (3 * x.length >> 2) & -4)
    const G = -4 & x.length
    let D = 2, p = 0
    for (; p < G; p += 4) {
        const I = U[x[p]] << 18 | U[x[p + 1]] << 12 | U[x[p + 2]] << 6 | U[x[p + 3]]
        if (I < 0) break
        E[D] = I >> 16; E[D + 1] = I >> 8; E[D + 2] = I
        D += 3
    }
    let B = 0, X = 0
    for (; p < x.length; p++) {
        const P = U[x[p]]
        if (P >= 0) {
            B = 65535 & (B << 6 | P)
            X += 6
            if (X >= 8) {
                X -= 8
                E[D++] = B >> X
            }
        }
    }

    if (D < 4) throw new Error('Protected response is too short')

    const xOffset = (E[2] << 8 | E[3]) % Fj
    const keySub = activeKeyBytes.subarray(64, 1088)
    const GBuf = new Uint8Array(Fj)
    GBuf.set(keySub.subarray(xOffset))
    GBuf.set(keySub.subarray(0, xOffset), Fj - xOffset)

    const D32 = new Uint32Array(E.buffer, E.byteOffset, Math.floor(D / 4))
    const p32 = new Uint32Array(GBuf.buffer, GBuf.byteOffset, 256)
    const BWords = D >> 2
    for (let r = 1; r < BWords; r++) {
        D32[r] = D32[r] ^ p32[(r - 1) % 256]
    }
    for (let I = BWords << 2; I < D; I++) {
        E[I] = E[I] ^ GBuf[(I - 4) % Fj]
    }

    const decryptedBytes = E.subarray(4, D)
    return JSON.parse(bytesToUtf8(decryptedBytes))
}

export function serializeParams(params: Record<string, any>, encode = true): string {
    const parts: string[] = []
    function enc(prefix: string, val: any): void {
        if (val === null || val === undefined) return
        if (Array.isArray(val)) {
            val.forEach((item, idx) => enc(`${prefix}[${idx}]`, item))
        } else if (typeof val === "object") {
            const sortedKeys = Object.keys(val).sort()
            for (const k of sortedKeys) {
                enc(prefix ? `${prefix}[${k}]` : k, val[k])
            }
        } else {
            parts.push(`${prefix}=${encode ? encodeURIComponent(String(val)) : String(val)}`)
        }
    }

    const sortedKeys = Object.keys(params).filter(k => k !== "_").sort()
    for (const k of sortedKeys) {
        enc(k, params[k])
    }
    return parts.join("&")
}
