package site.yongdonfarm.credit.entity;

import site.yongdonfarm.common.exception.ErrorCode;
import site.yongdonfarm.common.exception.GlobalException;

public enum EventType {
    SAVING {
        @Override
        public String defaultDescription(){
            return "적금 이벤트";
        }
        @Override
        public String convertStatus(String status){
            return switch (status) {
                case "ACTIVE" -> "적금 가입";
                case "COMPLETE" -> "적금 만기";
                case "TERMINATED" -> "적금 중도해지";
                default -> throw new GlobalException(ErrorCode.INVALID_CREDIT_STATUS);
            };
        }
    },
    DEPOSIT {
        @Override
        public String defaultDescription(){
            return "예금 이벤트";
        }
        @Override
        public String convertStatus(String status){
            return switch (status) {
                case "ACTIVE" -> "예금 가입";
                case "COMPLETE" -> "예금 만기";
                case "TERMINATED" -> "예금 중도해지";
                default -> throw new GlobalException(ErrorCode.INVALID_CREDIT_STATUS);
            };
        }
    },
    LOAN {
        @Override
        public String defaultDescription() {
            return "대출 이벤트";
        }

        @Override
        public String convertStatus(String status) {
            return switch (status) {
                case "WAIT" -> "대출 신청";
                case "ACTIVE" -> "대출 실행";
                case "OVERDUE" -> "대출 연체";
                case "COMPLETE" -> "대출 상환 완료";
                default -> throw new GlobalException(ErrorCode.INVALID_CREDIT_STATUS);
            };
        }
    };
    public abstract String defaultDescription();
    public abstract String convertStatus(String status);
}