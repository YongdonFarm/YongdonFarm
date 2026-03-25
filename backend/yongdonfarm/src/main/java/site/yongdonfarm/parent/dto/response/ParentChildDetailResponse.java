package site.yongdonfarm.parent.dto.response;

public record ParentChildDetailResponse(
        String childName,
        Long amount,
        Long totalLoan,
        Integer creditScore,
        Integer waitLoanCount,
        Integer waitQuestCount
) {
}
