package site.yongdonfarm.credit.dto.response;

public record CreditEventInfo(
        Long eventId,
        String productName,
        String statusText
) {
}
