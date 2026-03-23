package site.yongdonfarm.ai.sse.event;

public enum SseEventType {
    CONNECTED,
    CACHED,
    STARTED,
    CHUNK,
    COMPLETED,
    ERROR;

    public String value() {
        return name().toLowerCase();
    }
}
