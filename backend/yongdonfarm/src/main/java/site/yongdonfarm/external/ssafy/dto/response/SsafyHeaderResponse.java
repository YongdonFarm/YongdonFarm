package site.yongdonfarm.external.ssafy.dto.response;

public record SsafyHeaderResponse(
        String responseCode,
        String responseMessage,
        String apiName,
        String transmissionDate,
        String transmissionTime,
        String institutionCode,
        String apiKey,
        String apiServiceCode,
        String institutionTransactionUniqueNo
) {
}
