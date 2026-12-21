package voice_backend.service;

import org.junit.jupiter.api.BeforeEach;
import org.junit.jupiter.api.Test;
import org.junit.jupiter.api.io.TempDir;
import org.springframework.http.HttpStatus;
import org.springframework.mock.web.MockMultipartFile;
import org.springframework.web.multipart.MultipartFile;
import voice_backend.config.AudioUploadProperties;
import voice_backend.dto.AudioUploadResponse;
import voice_backend.exception.AudioStorageException;
import voice_backend.exception.InvalidAudioFileException;

import java.io.ByteArrayInputStream;
import java.io.File;
import java.io.IOException;
import java.io.InputStream;
import java.nio.charset.StandardCharsets;
import java.nio.file.Files;
import java.nio.file.Path;
import java.util.List;
import java.util.UUID;
import java.util.stream.Stream;

import static org.junit.jupiter.api.Assertions.*;

class AudioServiceTest {

    @TempDir
    Path tempDir;

    private AudioUploadProperties properties;
    private AudioService audioService;

    @BeforeEach
    void setUp() {
        properties = new AudioUploadProperties();
        properties.setUploadDir(tempDir.toString());
        properties.setMaxFileSizeBytes(10L * 1024 * 1024);
        properties.setAllowedExtensions(List.of("wav", "mp3"));
        audioService = new AudioService(properties);
    }

    @Test
    void storeAudio_validWav_savesWithUuidFilename() throws IOException {
        byte[] wavBytes = createValidWavBytes();
        MockMultipartFile file = new MockMultipartFile(
                "file", "sample.wav", "audio/wav", wavBytes
        );

        AudioUploadResponse response = audioService.storeAudio(file);

        assertNotNull(response.fileId());
        assertDoesNotThrow(() -> UUID.fromString(response.fileId()));
        assertEquals("sample.wav", response.originalFilename());
        assertEquals("audio/wav", response.contentType());
        assertEquals(wavBytes.length, response.sizeBytes());
        assertEquals("UPLOADED", response.status());
        assertNotNull(response.uploadedAt());

        Path expectedPath = tempDir.resolve(response.fileId() + ".wav");
        assertTrue(Files.exists(expectedPath));
        assertArrayEquals(wavBytes, Files.readAllBytes(expectedPath));
        assertFalse(Files.exists(tempDir.resolve("sample.wav")));
    }

    @Test
    void storeAudio_validMp3WithId3Header_succeeds() {
        byte[] mp3Bytes = new byte[]{'I', 'D', '3', 0x03, 0x00, 0x00, 0x00, 0x00, 0x00, 0x00, 0x01, 0x02};
        MockMultipartFile file = new MockMultipartFile(
                "file", "clip.mp3", "audio/mpeg", mp3Bytes
        );

        AudioUploadResponse response = audioService.storeAudio(file);

        assertEquals("clip.mp3", response.originalFilename());
        assertEquals("audio/mpeg", response.contentType());
        assertTrue(Files.exists(tempDir.resolve(response.fileId() + ".mp3")));
    }

    @Test
    void storeAudio_validMp3WithMpegFrameSync_succeeds() {
        byte[] mp3Bytes = new byte[]{(byte) 0xFF, (byte) 0xFB, (byte) 0x90, 0x00, 0x00, 0x00};
        MockMultipartFile file = new MockMultipartFile(
                "file", "frame.mp3", "audio/mp3", mp3Bytes
        );

        AudioUploadResponse response = audioService.storeAudio(file);

        assertEquals("frame.mp3", response.originalFilename());
        assertTrue(Files.exists(tempDir.resolve(response.fileId() + ".mp3")));
    }

    @Test
    void storeAudio_octetStreamWithValidWavHeader_succeedsAndNormalizesContentType() {
        MockMultipartFile file = new MockMultipartFile(
                "file", "mic.wav", "application/octet-stream", createValidWavBytes()
        );

        AudioUploadResponse response = audioService.storeAudio(file);

        assertEquals("audio/wav", response.contentType());
        assertTrue(Files.exists(tempDir.resolve(response.fileId() + ".wav")));
    }

    @Test
    void storeAudio_octetStreamWithInvalidWavHeader_throwsUnsupportedMediaType() {
        MockMultipartFile file = new MockMultipartFile(
                "file", "fake.wav", "application/octet-stream", "plain text".getBytes(StandardCharsets.UTF_8)
        );

        InvalidAudioFileException ex = assertThrows(
                InvalidAudioFileException.class,
                () -> audioService.storeAudio(file)
        );
        assertEquals(HttpStatus.UNSUPPORTED_MEDIA_TYPE, ex.getStatus());
        assertStorageDirectoryEmpty();
    }

    @Test
    void storeAudio_emptyFile_throwsBadRequest() {
        MockMultipartFile file = new MockMultipartFile(
                "file", "empty.wav", "audio/wav", new byte[0]
        );

        InvalidAudioFileException ex = assertThrows(
                InvalidAudioFileException.class,
                () -> audioService.storeAudio(file)
        );
        assertEquals(HttpStatus.BAD_REQUEST, ex.getStatus());
    }

    @Test
    void storeAudio_nullFile_throwsBadRequest() {
        InvalidAudioFileException ex = assertThrows(
                InvalidAudioFileException.class,
                () -> audioService.storeAudio(null)
        );
        assertEquals(HttpStatus.BAD_REQUEST, ex.getStatus());
    }

    @Test
    void storeAudio_oversizedFile_throwsContentTooLarge() {
        properties.setMaxFileSizeBytes(16);
        audioService = new AudioService(properties);

        byte[] largeWav = new byte[32];
        byte[] header = createValidWavBytes();
        System.arraycopy(header, 0, largeWav, 0, Math.min(header.length, largeWav.length));

        MockMultipartFile file = new MockMultipartFile(
                "file", "large.wav", "audio/wav", largeWav
        );

        InvalidAudioFileException ex = assertThrows(
                InvalidAudioFileException.class,
                () -> audioService.storeAudio(file)
        );
        assertEquals(HttpStatus.CONTENT_TOO_LARGE, ex.getStatus());
        assertStorageDirectoryEmpty();
    }

    @Test
    void storeAudio_unsupportedExtension_throwsUnsupportedMediaType() {
        MockMultipartFile file = new MockMultipartFile(
                "file", "notes.txt", "text/plain", "hello".getBytes(StandardCharsets.UTF_8)
        );

        InvalidAudioFileException ex = assertThrows(
                InvalidAudioFileException.class,
                () -> audioService.storeAudio(file)
        );
        assertEquals(HttpStatus.UNSUPPORTED_MEDIA_TYPE, ex.getStatus());
    }

    @Test
    void storeAudio_mismatchedMimeType_throwsUnsupportedMediaType() {
        MockMultipartFile file = new MockMultipartFile(
                "file", "sample.wav", "audio/mpeg", createValidWavBytes()
        );

        InvalidAudioFileException ex = assertThrows(
                InvalidAudioFileException.class,
                () -> audioService.storeAudio(file)
        );
        assertEquals(HttpStatus.UNSUPPORTED_MEDIA_TYPE, ex.getStatus());
    }

    @Test
    void storeAudio_missingMimeType_throwsUnsupportedMediaType() {
        MockMultipartFile file = new MockMultipartFile(
                "file", "sample.wav", null, createValidWavBytes()
        );

        InvalidAudioFileException ex = assertThrows(
                InvalidAudioFileException.class,
                () -> audioService.storeAudio(file)
        );
        assertEquals(HttpStatus.UNSUPPORTED_MEDIA_TYPE, ex.getStatus());
    }

    @Test
    void storeAudio_invalidMp3Header_throwsUnsupportedMediaType() {
        byte[] randomBytes = new byte[]{(byte) 0xFF, (byte) 0xFF, 0x00, 0x00, 0x01, 0x02};
        MockMultipartFile file = new MockMultipartFile(
                "file", "bad.mp3", "audio/mpeg", randomBytes
        );

        InvalidAudioFileException ex = assertThrows(
                InvalidAudioFileException.class,
                () -> audioService.storeAudio(file)
        );
        assertEquals(HttpStatus.UNSUPPORTED_MEDIA_TYPE, ex.getStatus());
    }

    @Test
    void storeAudio_pathTraversalFilename_sanitizesAndStoresInsideRoot() throws IOException {
        MockMultipartFile file = new MockMultipartFile(
                "file", "../../etc/secret.wav", "audio/wav", createValidWavBytes()
        );

        AudioUploadResponse response = audioService.storeAudio(file);

        assertEquals("secret.wav", response.originalFilename());
        Path stored = tempDir.resolve(response.fileId() + ".wav").normalize();
        assertTrue(stored.startsWith(tempDir.toAbsolutePath().normalize()));
        assertTrue(Files.exists(stored));

        try (Stream<Path> files = Files.list(tempDir)) {
            List<Path> list = files.toList();
            assertEquals(1, list.size());
            assertEquals(stored.getFileName(), list.get(0).getFileName());
        }
    }

    @Test
    void storeAudio_windowsPathTraversalFilename_sanitizesSuccessfully() {
        MockMultipartFile file = new MockMultipartFile(
                "file", "..\\..\\Windows\\clip.wav", "audio/wav", createValidWavBytes()
        );

        AudioUploadResponse response = audioService.storeAudio(file);

        assertEquals("clip.wav", response.originalFilename());
        assertTrue(Files.exists(tempDir.resolve(response.fileId() + ".wav")));
    }

    @Test
    void storeAudio_nullByteInFilename_throwsBadRequest() {
        MockMultipartFile file = new MockMultipartFile(
                "file", "evil\0.wav", "audio/wav", createValidWavBytes()
        );

        InvalidAudioFileException ex = assertThrows(
                InvalidAudioFileException.class,
                () -> audioService.storeAudio(file)
        );
        assertEquals(HttpStatus.BAD_REQUEST, ex.getStatus());
    }

    @Test
    void storeAudio_dotDotFilename_throwsBadRequest() {
        MockMultipartFile file = new MockMultipartFile(
                "file", "..", "audio/wav", createValidWavBytes()
        );

        InvalidAudioFileException ex = assertThrows(
                InvalidAudioFileException.class,
                () -> audioService.storeAudio(file)
        );
        assertEquals(HttpStatus.BAD_REQUEST, ex.getStatus());
    }

    @Test
    void storeAudio_ioFailureMidWrite_cleansUpPartialFileAndThrowsStorageException() {
        byte[] wavBytes = createValidWavBytes();
        MultipartFile failingFile = new FailingStreamMultipartFile("broken.wav", "audio/wav", wavBytes);

        assertThrows(AudioStorageException.class, () -> audioService.storeAudio(failingFile));
        assertStorageDirectoryEmpty();
    }

    private void assertStorageDirectoryEmpty() {
        if (!Files.exists(tempDir)) {
            return;
        }
        try (Stream<Path> files = Files.list(tempDir)) {
            assertEquals(0, files.count(), "Expected no leftover files in upload directory");
        } catch (IOException ex) {
            fail("Failed to inspect temp upload directory", ex);
        }
    }

    private byte[] createValidWavBytes() {
        return new byte[]{
                'R', 'I', 'F', 'F',
                0x24, 0x00, 0x00, 0x00,
                'W', 'A', 'V', 'E',
                'f', 'm', 't', ' ',
                0x10, 0x00, 0x00, 0x00
        };
    }

    private static class FailingStreamMultipartFile implements MultipartFile {

        private final String filename;
        private final String contentType;
        private final byte[] bytes;
        private int streamCalls;

        private FailingStreamMultipartFile(String filename, String contentType, byte[] bytes) {
            this.filename = filename;
            this.contentType = contentType;
            this.bytes = bytes;
        }

        @Override
        public String getName() {
            return "file";
        }

        @Override
        public String getOriginalFilename() {
            return filename;
        }

        @Override
        public String getContentType() {
            return contentType;
        }

        @Override
        public boolean isEmpty() {
            return bytes.length == 0;
        }

        @Override
        public long getSize() {
            return bytes.length;
        }

        @Override
        public byte[] getBytes() {
            return bytes;
        }

        @Override
        public InputStream getInputStream() {
            streamCalls++;
            if (streamCalls == 1) {
                return new ByteArrayInputStream(bytes);
            }
            return new InputStream() {
                private int index;

                @Override
                public int read() throws IOException {
                    if (index >= 4) {
                        throw new IOException("Simulated disk write interruption");
                    }
                    return bytes[index++] & 0xFF;
                }
            };
        }

        @Override
        public void transferTo(File dest) {
            throw new UnsupportedOperationException();
        }
    }
}
