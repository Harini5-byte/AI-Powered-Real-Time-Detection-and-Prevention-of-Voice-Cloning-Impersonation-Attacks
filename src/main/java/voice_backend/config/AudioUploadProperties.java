package voice_backend.config;

import jakarta.validation.constraints.NotBlank;
import jakarta.validation.constraints.NotEmpty;
import jakarta.validation.constraints.Positive;
import org.springframework.boot.context.properties.ConfigurationProperties;
import org.springframework.stereotype.Component;
import org.springframework.validation.annotation.Validated;

import java.util.List;

@Component
@ConfigurationProperties(prefix = "app.audio")
@Validated
public class AudioUploadProperties {

    @NotBlank(message = "app.audio.upload-dir must not be blank")
    private String uploadDir = System.getProperty("user.home") + "/voice-backend-uploads";

    @Positive(message = "app.audio.max-file-size-bytes must be positive")
    private long maxFileSizeBytes = 10L * 1024 * 1024;

    @NotEmpty(message = "app.audio.allowed-extensions must not be empty")
    private List<String> allowedExtensions = List.of("wav", "mp3");

    public String getUploadDir() {
        return uploadDir;
    }

    public void setUploadDir(String uploadDir) {
        this.uploadDir = uploadDir;
    }

    public long getMaxFileSizeBytes() {
        return maxFileSizeBytes;
    }

    public void setMaxFileSizeBytes(long maxFileSizeBytes) {
        this.maxFileSizeBytes = maxFileSizeBytes;
    }

    public List<String> getAllowedExtensions() {
        return allowedExtensions;
    }

    public void setAllowedExtensions(List<String> allowedExtensions) {
        this.allowedExtensions = allowedExtensions;
    }
}
