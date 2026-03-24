package site.yongdonfarm.parent.enums;

public enum GranaryType {
    DEPOSIT("예금"),
    SAVING("적금");

    private final String label;

    GranaryType(String label) {
        this.label = label;
    }

    public String getLabel() {
        return label;
    }

    public boolean isDeposit() {
        return this == DEPOSIT;
    }

    public boolean isSaving() {
        return this == SAVING;
    }
}
