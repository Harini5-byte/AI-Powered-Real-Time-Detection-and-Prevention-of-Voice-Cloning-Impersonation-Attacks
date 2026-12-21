package voice_backend.dto;

import java.time.Instant;

public record AudioUploadResponse(
        String fileId,
        String originalFilename,
        String contentType,
        long sizeBytes,
        String status,
        String message,
        Instant uploadedAt
) {
}
