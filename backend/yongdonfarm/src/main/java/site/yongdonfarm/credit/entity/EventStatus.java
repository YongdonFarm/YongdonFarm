package site.yongdonfarm.credit.entity;

public enum EventStatus {
    ACTIVE("가입"),
    COMPLETE("만기"),
    TERMINATED("중도해지"),
    WAIT("신청"),
    OVERDUE("연체"),
    LOANCOMPLETE("상환 완료");

    private final String label;

    EventStatus(String label) {
        this.label = label;
    }

    public String getLabel() {
        return label;
    }
}
