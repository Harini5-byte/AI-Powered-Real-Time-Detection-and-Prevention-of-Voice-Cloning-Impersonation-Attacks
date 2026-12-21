package voice_backend.controller;

import org.springframework.http.HttpStatus;
import org.springframework.http.MediaType;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RequestParam;
import org.springframework.web.bind.annotation.RestController;
import org.springframework.web.multipart.MultipartFile;
import voice_backend.dto.AudioUploadResponse;
import voice_backend.service.AudioService;

@RestController
@RequestMapping("/api/audio")
public class AudioController {

    private final AudioService audioService;

    public AudioController(AudioService audioService) {
        this.audioService = audioService;
    }

    @PostMapping(value = "/upload", produces = MediaType.APPLICATION_JSON_VALUE)
    public ResponseEntity<AudioUploadResponse> uploadAudio(@RequestParam("file") MultipartFile file) {
        AudioUploadResponse response = audioService.storeAudio(file);
        return ResponseEntity.status(HttpStatus.CREATED).body(response);
    }
}
