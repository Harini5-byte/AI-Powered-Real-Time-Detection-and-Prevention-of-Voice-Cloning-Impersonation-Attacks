package voice_backend.controller;

import org.junit.jupiter.api.Test;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.boot.webmvc.test.autoconfigure.WebMvcTest;
import org.springframework.http.HttpStatus;
import org.springframework.http.MediaType;
import org.springframework.mock.web.MockMultipartFile;
import org.springframework.test.context.bean.override.mockito.MockitoBean;
import org.springframework.test.web.servlet.MockMvc;
import org.springframework.web.multipart.MaxUploadSizeExceededException;
import voice_backend.dto.AudioUploadResponse;
import voice_backend.exception.AudioStorageException;
import voice_backend.exception.InvalidAudioFileException;
import voice_backend.service.AudioService;

import java.time.Instant;

import static org.mockito.ArgumentMatchers.any;
import static org.mockito.Mockito.when;
import static org.springframework.test.web.servlet.request.MockMvcRequestBuilders.get;
import static org.springframework.test.web.servlet.request.MockMvcRequestBuilders.multipart;
import static org.springframework.test.web.servlet.result.MockMvcResultMatchers.*;

@WebMvcTest(AudioController.class)
class AudioControllerTest {

    @Autowired
    private MockMvc mockMvc;

    @MockitoBean
    private AudioService audioService;

    @Test
    void uploadAudio_validFile_returnsCreatedJson() throws Exception {
        MockMultipartFile file = new MockMultipartFile(
                "file", "sample.wav", "audio/wav", new byte[]{'R', 'I', 'F', 'F'}
        );
        AudioUploadResponse response = new AudioUploadResponse(
                "550e8400-e29b-41d4-a716-446655440000",
                "sample.wav",
                "audio/wav",
                4L,
                "UPLOADED",
                "Audio uploaded and validated successfully",
                Instant.parse("2026-12-21T15:00:00Z")
        );
        when(audioService.storeAudio(any())).thenReturn(response);

        mockMvc.perform(multipart("/api/audio/upload").file(file))
                .andExpect(status().isCreated())
                .andExpect(content().contentTypeCompatibleWith(MediaType.APPLICATION_JSON))
                .andExpect(jsonPath("$.fileId").value("550e8400-e29b-41d4-a716-446655440000"))
                .andExpect(jsonPath("$.originalFilename").value("sample.wav"))
                .andExpect(jsonPath("$.contentType").value("audio/wav"))
                .andExpect(jsonPath("$.sizeBytes").value(4))
                .andExpect(jsonPath("$.status").value("UPLOADED"))
                .andExpect(jsonPath("$.message").value("Audio uploaded and validated successfully"));
    }

    @Test
    void uploadAudio_missingFilePart_returnsBadRequestJson() throws Exception {
        mockMvc.perform(multipart("/api/audio/upload"))
                .andExpect(status().isBadRequest())
                .andExpect(content().contentTypeCompatibleWith(MediaType.APPLICATION_JSON))
                .andExpect(jsonPath("$.status").value(400))
                .andExpect(jsonPath("$.path").value("/api/audio/upload"))
                .andExpect(jsonPath("$.message").value("Missing required multipart file part: file"));
    }

    @Test
    void uploadAudio_emptyFile_returnsBadRequestJson() throws Exception {
        MockMultipartFile file = new MockMultipartFile(
                "file", "empty.wav", "audio/wav", new byte[0]
        );
        when(audioService.storeAudio(any()))
                .thenThrow(new InvalidAudioFileException(
                        HttpStatus.BAD_REQUEST,
                        "Please select a non-empty audio file"
                ));

        mockMvc.perform(multipart("/api/audio/upload").file(file))
                .andExpect(status().isBadRequest())
                .andExpect(content().contentTypeCompatibleWith(MediaType.APPLICATION_JSON))
                .andExpect(jsonPath("$.status").value(400))
                .andExpect(jsonPath("$.error").value("Bad Request"))
                .andExpect(jsonPath("$.message").value("Please select a non-empty audio file"))
                .andExpect(jsonPath("$.path").value("/api/audio/upload"));
    }

    @Test
    void uploadAudio_oversizedFile_returnsContentTooLargeJson() throws Exception {
        MockMultipartFile file = new MockMultipartFile(
                "file", "big.wav", "audio/wav", new byte[]{'R', 'I', 'F', 'F'}
        );
        when(audioService.storeAudio(any()))
                .thenThrow(new MaxUploadSizeExceededException(10L * 1024 * 1024));

        mockMvc.perform(multipart("/api/audio/upload").file(file))
                .andExpect(status().isContentTooLarge())
                .andExpect(content().contentTypeCompatibleWith(MediaType.APPLICATION_JSON))
                .andExpect(jsonPath("$.status").value(413))
                .andExpect(jsonPath("$.message").value("Uploaded file exceeds the maximum allowed size of 10 MB"))
                .andExpect(jsonPath("$.path").value("/api/audio/upload"));
    }

    @Test
    void uploadAudio_invalidFormatOrHeader_returnsUnsupportedMediaTypeJson() throws Exception {
        MockMultipartFile file = new MockMultipartFile(
                "file", "fake.wav", "audio/wav", new byte[]{1, 2, 3, 4}
        );
        when(audioService.storeAudio(any()))
                .thenThrow(new InvalidAudioFileException(
                        HttpStatus.UNSUPPORTED_MEDIA_TYPE,
                        "Uploaded file content does not match a valid WAV audio header"
                ));

        mockMvc.perform(multipart("/api/audio/upload").file(file))
                .andExpect(status().isUnsupportedMediaType())
                .andExpect(content().contentTypeCompatibleWith(MediaType.APPLICATION_JSON))
                .andExpect(jsonPath("$.status").value(415))
                .andExpect(jsonPath("$.error").value("Unsupported Media Type"))
                .andExpect(jsonPath("$.message").value("Uploaded file content does not match a valid WAV audio header"));
    }

    @Test
    void uploadAudio_storageFailure_returnsInternalServerErrorJson() throws Exception {
        MockMultipartFile file = new MockMultipartFile(
                "file", "sample.wav", "audio/wav", new byte[]{'R', 'I', 'F', 'F'}
        );
        when(audioService.storeAudio(any()))
                .thenThrow(new AudioStorageException("Disk full"));

        mockMvc.perform(multipart("/api/audio/upload").file(file))
                .andExpect(status().isInternalServerError())
                .andExpect(content().contentTypeCompatibleWith(MediaType.APPLICATION_JSON))
                .andExpect(jsonPath("$.status").value(500))
                .andExpect(jsonPath("$.error").value("Internal Server Error"))
                .andExpect(jsonPath("$.message").value("Failed to store the uploaded audio file"));
    }

    @Test
    void uploadAudio_wrongMethod_returnsMethodNotAllowedJson() throws Exception {
        mockMvc.perform(get("/api/audio/upload"))
                .andExpect(status().isMethodNotAllowed())
                .andExpect(content().contentTypeCompatibleWith(MediaType.APPLICATION_JSON))
                .andExpect(jsonPath("$.status").value(405));
    }
}
