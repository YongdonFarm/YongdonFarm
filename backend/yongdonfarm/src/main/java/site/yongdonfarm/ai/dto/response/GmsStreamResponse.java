package site.yongdonfarm.ai.dto.response;

public record GmsStreamResponse(
        String type,
        String content
) {
    public static GmsStreamResponse delta(String content){
        return new GmsStreamResponse("delta", content);
    }
    public static GmsStreamResponse done(){
        return new GmsStreamResponse("done", "");
    }
}
