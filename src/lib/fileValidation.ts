import { createHash } from 'node:crypto';

type FileTypeResult = { mime: string; ext: string } | undefined;
type FileTypeFromBufferFn = (buffer: Uint8Array | Buffer) => Promise<FileTypeResult>;

const dynamicEsmImport = new Function('specifier', 'return import(specifier)') as (
  specifier: string,
) => Promise<{ fileTypeFromBuffer?: FileTypeFromBufferFn }>;

async function detectWithFileType(buffer: Buffer): Promise<FileTypeResult> {
  try {
    const mod = await dynamicEsmImport('file-type');
    if (typeof mod.fileTypeFromBuffer === 'function') {
      return await mod.fileTypeFromBuffer(buffer);
    }
  } catch {
    // Fallback sang detectMagicMimeFallback nếu môi trường CJS không nạp được ESM
  }
  return undefined;
}

export const ALLOWED_MEDIA_MIMES: Record<string, string> = {
  'image/jpeg': 'jpg',
  'image/png': 'png',
  'image/webp': 'webp',
  'application/pdf': 'pdf',
};

export const ALLOWED_SUBMISSION_MIMES: Record<string, string> = {
  ...ALLOWED_MEDIA_MIMES,
  'application/vnd.openxmlformats-officedocument.wordprocessingml.document': 'docx',
};

export interface VerifiedFileInfo {
  mime: string;
  ext: string;
  sha256: string;
}

/**
 * Fallback magic byte detection for common formats in case file-type returns undefined
 * or for strict header verification.
 */
function detectMagicMimeFallback(buffer: Buffer): { mime: string; ext: string } | null {
  if (buffer.length < 4) return null;

  // JPEG: FF D8 FF
  if (buffer[0] === 0xff && buffer[1] === 0xd8 && buffer[2] === 0xff) {
    return { mime: 'image/jpeg', ext: 'jpg' };
  }
  // PNG: 89 50 4E 47 0D 0A 1A 0A
  if (
    buffer.length >= 8 &&
    buffer[0] === 0x89 &&
    buffer[1] === 0x50 &&
    buffer[2] === 0x4e &&
    buffer[3] === 0x47
  ) {
    return { mime: 'image/png', ext: 'png' };
  }
  // WEBP: RIFF....WEBP
  if (
    buffer.length >= 12 &&
    buffer.subarray(0, 4).toString('ascii') === 'RIFF' &&
    buffer.subarray(8, 12).toString('ascii') === 'WEBP'
  ) {
    return { mime: 'image/webp', ext: 'webp' };
  }
  // PDF: %PDF-
  if (buffer.length >= 5 && buffer.subarray(0, 5).toString('ascii') === '%PDF-') {
    return { mime: 'application/pdf', ext: 'pdf' };
  }
  // ZIP/DOCX: PK\x03\x04
  if (
    buffer[0] === 0x50 &&
    buffer[1] === 0x4b &&
    buffer[2] === 0x03 &&
    buffer[3] === 0x04
  ) {
    return {
      mime: 'application/vnd.openxmlformats-officedocument.wordprocessingml.document',
      ext: 'docx',
    };
  }

  return null;
}

export async function verifyFileMagicBytes(
  buffer: Buffer,
  declaredMime: string,
  allowedMap: Record<string, string>,
): Promise<VerifiedFileInfo> {
  const detected = (await detectWithFileType(buffer)) ?? detectMagicMimeFallback(buffer);

  if (!detected) {
    throw new Error('Không thể xác thực định dạng tệp (magic bytes không hợp lệ).');
  }

  const normalizedDeclared = declaredMime.toLowerCase().trim();
  const detectedMime = detected.mime.toLowerCase();

  if (!(detectedMime in allowedMap)) {
    throw new Error(`Định dạng tệp "${detectedMime}" không nằm trong danh sách cho phép.`);
  }

  if (normalizedDeclared && normalizedDeclared !== detectedMime) {
    // Allow zip container when declared as docx and detected as zip/docx
    const isDocxDeclared =
      normalizedDeclared ===
      'application/vnd.openxmlformats-officedocument.wordprocessingml.document';
    const isZipOrDocxDetected =
      detectedMime === 'application/zip' ||
      detectedMime === 'application/vnd.openxmlformats-officedocument.wordprocessingml.document';

    if (!(isDocxDeclared && isZipOrDocxDetected)) {
      throw new Error(
        `Kiểu MIME khai báo (${normalizedDeclared}) không khớp với nội dung thực tế của tệp (${detectedMime}).`,
      );
    }
  }

  const sha256 = createHash('sha256').update(buffer).digest('hex');

  return {
    mime: detectedMime,
    ext: allowedMap[detectedMime] || detected.ext,
    sha256,
  };
}
