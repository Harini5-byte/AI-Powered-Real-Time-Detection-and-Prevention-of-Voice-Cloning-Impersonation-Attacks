
package voice_backend.controller;

import org.springframework.web.bind.annotation.*;
import org.springframework.web.multipart.MultipartFile;

@RestController
@RequestMapping("/api/audio")
public class AudioController {

    @PostMapping("/upload")
    public String uploadAudio(@RequestParam("file") MultipartFile file) {

        if (file.isEmpty()) {
            return "Please select an audio file!";
        }

        return "Audio uploaded successfully: " + file.getOriginalFilename();
    }
}
