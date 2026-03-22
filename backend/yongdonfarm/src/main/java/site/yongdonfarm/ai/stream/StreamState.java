package site.yongdonfarm.ai.stream;

import java.time.LocalDateTime;

public class StreamState {
    private final StringBuilder builder = new StringBuilder();
    private LocalDateTime generatedAt;

    public void append(String chunk) {
        builder.append(chunk);
    }

    public boolean hasContent() {
        return !builder.isEmpty();
    }

    public String fullContent() {
        return builder.toString();
    }

    public void markGeneratedAt(LocalDateTime time) {
        this.generatedAt = time;
    }

    public LocalDateTime generatedAt() {
        return generatedAt;
    }
}

