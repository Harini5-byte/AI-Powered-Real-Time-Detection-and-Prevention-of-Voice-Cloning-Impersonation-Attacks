package voice_backend.service;

import org.slf4j.Logger;
import org.slf4j.LoggerFactory;
import org.springframework.http.HttpStatus;
import org.springframework.stereotype.Service;
import org.springframework.web.multipart.MultipartFile;
import voice_backend.config.AudioUploadProperties;
import voice_backend.dto.AudioUploadResponse;
import voice_backend.exception.AudioStorageException;
import voice_backend.exception.InvalidAudioFileException;

import java.io.IOException;
import java.io.InputStream;
import java.io.OutputStream;
import java.nio.file.Files;
import java.nio.file.Path;
import java.nio.file.Paths;
import java.nio.file.StandardOpenOption;
import java.time.Instant;
import java.util.Locale;
import java.util.Map;
import java.util.Set;
import java.util.UUID;
import java.util.regex.Pattern;
import java.util.stream.Collectors;

@Service
public class AudioService {

    private static final Logger log = LoggerFactory.getLogger(AudioService.class);

    private static final String OCTET_STREAM = "application/octet-stream";
    private static final String STATUS_UPLOADED = "UPLOADED";
    private static final int HEADER_BYTES_TO_READ = 12;
    private static final int COPY_BUFFER_SIZE = 8192;
    private static final int MAX_DISPLAY_FILENAME_LENGTH = 255;
    private static final Pattern CONTROL_CHARS = Pattern.compile("[\\p{Cntrl}]");

    private static final Map<String, Set<String>> ALLOWED_MIME_TYPES_BY_EXTENSION = Map.of(
            "wav", Set.of("audio/wav", "audio/x-wav", "audio/wave", "audio/vnd.wave"),
            "mp3", Set.of("audio/mpeg", "audio/mp3", "audio/x-mp3", "audio/mpeg3", "audio/x-mpeg-3")
    );

    private static final Map<String, String> CANONICAL_MIME_TYPE_BY_EXTENSION = Map.of(
            "wav", "audio/wav",
            "mp3", "audio/mpeg"
    );

    private final AudioUploadProperties properties;
    private final Path storageRoot;
    private final Set<String> allowedExtensions;

    public AudioService(AudioUploadProperties properties) {
        this.properties = properties;
        this.storageRoot = Paths.get(properties.getUploadDir()).toAbsolutePath().normalize();
        this.allowedExtensions = properties.getAllowedExtensions().stream()
                .map(this::normalizeExtension)
                .filter(ext -> !ext.isEmpty())
                .collect(Collectors.toUnmodifiableSet());
    }

    public AudioUploadResponse storeAudio(MultipartFile file) {
        validatePresenceAndSize(file);

        String sanitizedFilename = sanitizeOriginalFilename(file.getOriginalFilename());
        String extension = extractAndValidateExtension(sanitizedFilename);
        String resolvedContentType = validateContentType(file.getContentType(), extension);
        validateFileSignature(file, extension);

        String fileId = UUID.randomUUID().toString();
        String storedFilename = fileId + "." + extension;
        Path targetPath = resolveSafeTargetPath(storedFilename);

        long bytesWritten = writeToStorage(file, targetPath);
        Instant uploadedAt = Instant.now();

        log.info("Stored audio fileId={}, extension={}, sizeBytes={}, contentType={}",
                fileId, extension, bytesWritten, resolvedContentType);

        return new AudioUploadResponse(
                fileId,
                sanitizedFilename,
                resolvedContentType,
                bytesWritten,
                STATUS_UPLOADED,
                "Audio uploaded and validated successfully",
                uploadedAt
        );
    }

    Path getStorageRoot() {
        return storageRoot;
    }

    private void validatePresenceAndSize(MultipartFile file) {
        if (file == null || file.isEmpty() || file.getSize() <= 0) {
            throw new InvalidAudioFileException(
                    HttpStatus.BAD_REQUEST,
                    "Please select a non-empty audio file"
            );
        }

        if (file.getSize() > properties.getMaxFileSizeBytes()) {
            throw new InvalidAudioFileException(
                    HttpStatus.CONTENT_TOO_LARGE,
                    "Uploaded file exceeds the maximum allowed size of "
                            + formatMaxSize(properties.getMaxFileSizeBytes())
            );
        }
    }

    private String sanitizeOriginalFilename(String rawFilename) {
        if (rawFilename == null) {
            throw new InvalidAudioFileException(
                    HttpStatus.BAD_REQUEST,
                    "Uploaded file must include a valid filename"
            );
        }

        if (rawFilename.indexOf('\0') >= 0) {
            throw new InvalidAudioFileException(
                    HttpStatus.BAD_REQUEST,
                    "Uploaded filename contains invalid characters"
            );
        }

        String cleaned = CONTROL_CHARS.matcher(rawFilename).replaceAll("");
        int lastSlash = Math.max(cleaned.lastIndexOf('/'), cleaned.lastIndexOf('\\'));
        String baseName = (lastSlash >= 0 ? cleaned.substring(lastSlash + 1) : cleaned).trim();

        if (baseName.isEmpty() || ".".equals(baseName) || "..".equals(baseName)) {
            throw new InvalidAudioFileException(
                    HttpStatus.BAD_REQUEST,
                    "Uploaded file must include a valid filename"
            );
        }

        if (baseName.length() > MAX_DISPLAY_FILENAME_LENGTH) {
            int dotIndex = baseName.lastIndexOf('.');
            if (dotIndex > 0 && dotIndex < baseName.length() - 1) {
                String extPart = baseName.substring(dotIndex);
                int maxPrefixLength = Math.max(1, MAX_DISPLAY_FILENAME_LENGTH - extPart.length());
                baseName = baseName.substring(0, maxPrefixLength) + extPart;
            } else {
                baseName = baseName.substring(0, MAX_DISPLAY_FILENAME_LENGTH);
            }
        }

        return baseName;
    }

    private String extractAndValidateExtension(String filename) {
        int dotIndex = filename.lastIndexOf('.');
        if (dotIndex <= 0 || dotIndex == filename.length() - 1) {
            throw new InvalidAudioFileException(
                    HttpStatus.UNSUPPORTED_MEDIA_TYPE,
                    "Unsupported file format. Only .wav and .mp3 files are allowed"
            );
        }

        String extension = normalizeExtension(filename.substring(dotIndex + 1));
        if (!allowedExtensions.contains(extension) || !ALLOWED_MIME_TYPES_BY_EXTENSION.containsKey(extension)) {
            throw new InvalidAudioFileException(
                    HttpStatus.UNSUPPORTED_MEDIA_TYPE,
                    "Unsupported file format '." + extension + "'. Only .wav and .mp3 files are allowed"
            );
        }

        return extension;
    }

    private String validateContentType(String rawContentType, String extension) {
        if (rawContentType == null || rawContentType.isBlank()) {
            throw new InvalidAudioFileException(
                    HttpStatus.UNSUPPORTED_MEDIA_TYPE,
                    "Missing Content-Type header for uploaded audio file"
            );
        }

        String normalized = rawContentType.split(";", 2)[0].trim().toLowerCase(Locale.ROOT);
        if (normalized.isEmpty()) {
            throw new InvalidAudioFileException(
                    HttpStatus.UNSUPPORTED_MEDIA_TYPE,
                    "Missing Content-Type header for uploaded audio file"
            );
        }

        if (OCTET_STREAM.equals(normalized)) {
            // Allowed only when extension and header signature validation both pass.
            return CANONICAL_MIME_TYPE_BY_EXTENSION.get(extension);
        }

        Set<String> allowedMimes = ALLOWED_MIME_TYPES_BY_EXTENSION.getOrDefault(extension, Set.of());
        if (!allowedMimes.contains(normalized)) {
            throw new InvalidAudioFileException(
                    HttpStatus.UNSUPPORTED_MEDIA_TYPE,
                    "Content-Type '" + normalized + "' does not match expected audio format '." + extension + "'"
            );
        }

        return normalized;
    }

    private void validateFileSignature(MultipartFile file, String extension) {
        byte[] header = readHeaderBytes(file);
        boolean validSignature = switch (extension) {
            case "wav" -> isValidWavHeader(header);
            case "mp3" -> isValidMp3Header(header);
            default -> false;
        };

        if (!validSignature) {
            throw new InvalidAudioFileException(
                    HttpStatus.UNSUPPORTED_MEDIA_TYPE,
                    "Uploaded file content does not match a valid "
                            + extension.toUpperCase(Locale.ROOT) + " audio header"
            );
        }
    }

    private byte[] readHeaderBytes(MultipartFile file) {
        byte[] buffer = new byte[HEADER_BYTES_TO_READ];
        int totalRead = 0;

        try (InputStream in = file.getInputStream()) {
            while (totalRead < HEADER_BYTES_TO_READ) {
                int read = in.read(buffer, totalRead, HEADER_BYTES_TO_READ - totalRead);
                if (read == -1) {
                    break;
                }
                totalRead += read;
            }
        } catch (IOException ex) {
            throw new AudioStorageException("Failed to read uploaded audio file header", ex);
        }

        if (totalRead == HEADER_BYTES_TO_READ) {
            return buffer;
        }
        byte[] actual = new byte[totalRead];
        System.arraycopy(buffer, 0, actual, 0, totalRead);
        return actual;
    }

    private boolean isValidWavHeader(byte[] header) {
        if (header.length < 12) {
            return false;
        }
        return header[0] == 'R' && header[1] == 'I' && header[2] == 'F' && header[3] == 'F'
                && header[8] == 'W' && header[9] == 'A' && header[10] == 'V' && header[11] == 'E';
    }

    private boolean isValidMp3Header(byte[] header) {
        if (header.length >= 3 && header[0] == 'I' && header[1] == 'D' && header[2] == '3') {
            return true;
        }

        if (header.length >= 2) {
            int first = header[0] & 0xFF;
            int second = header[1] & 0xFF;
            boolean hasSync = (first == 0xFF) && ((second & 0xE0) == 0xE0);
            int mpegVersion = (second >> 3) & 0x03; // 0x01 is reserved
            int layer = (second >> 1) & 0x03;       // 0x01 is Layer III (MP3)
            return hasSync && mpegVersion != 0x01 && layer == 0x01;
        }

        return false;
    }

    private Path resolveSafeTargetPath(String storedFilename) {
        Path targetPath = storageRoot.resolve(storedFilename).normalize();
        if (!targetPath.startsWith(storageRoot) || !storageRoot.equals(targetPath.getParent())) {
            throw new AudioStorageException("Resolved upload path escaped the configured storage directory");
        }
        return targetPath;
    }

    private long writeToStorage(MultipartFile file, Path targetPath) {
        try {
            Files.createDirectories(storageRoot);
        } catch (IOException ex) {
            throw new AudioStorageException("Unable to prepare audio upload storage directory", ex);
        }

        long maxBytes = properties.getMaxFileSizeBytes();
        long totalWritten = 0;

        try (InputStream in = file.getInputStream();
             OutputStream out = Files.newOutputStream(targetPath, StandardOpenOption.CREATE_NEW)) {
            byte[] buffer = new byte[COPY_BUFFER_SIZE];
            int bytesRead;
            while ((bytesRead = in.read(buffer)) != -1) {
                totalWritten += bytesRead;
                if (totalWritten > maxBytes) {
                    throw new InvalidAudioFileException(
                            HttpStatus.CONTENT_TOO_LARGE,
                            "Uploaded file exceeds the maximum allowed size of " + formatMaxSize(maxBytes)
                    );
                }
                out.write(buffer, 0, bytesRead);
            }
            return totalWritten;
        } catch (InvalidAudioFileException ex) {
            deleteQuietly(targetPath);
            throw ex;
        } catch (IOException | RuntimeException ex) {
            deleteQuietly(targetPath);
            throw new AudioStorageException("Failed to write audio file to storage", ex);
        }
    }

    private void deleteQuietly(Path path) {
        try {
            Files.deleteIfExists(path);
        } catch (IOException cleanupEx) {
            log.warn("Failed to clean up partial upload file {}: {}", path.getFileName(), cleanupEx.getMessage());
        }
    }

    private String normalizeExtension(String ext) {
        String trimmed = ext.trim().toLowerCase(Locale.ROOT);
        return trimmed.startsWith(".") ? trimmed.substring(1) : trimmed;
    }

    private String formatMaxSize(long maxBytes) {
        long mb = 1024L * 1024L;
        if (maxBytes % mb == 0) {
            return (maxBytes / mb) + " MB";
        }
        return maxBytes + " bytes";
    }
}
