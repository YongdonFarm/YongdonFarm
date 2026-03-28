package site.yongdonfarm.common.exception;

import lombok.Getter;
import lombok.RequiredArgsConstructor;
import org.springframework.http.HttpStatus;

import static org.springframework.http.HttpStatus.*;

@Getter
@RequiredArgsConstructor
public enum ErrorCode {
    REFRESH_TOKEN_EXPIRED(UNAUTHORIZED, 1000, "로그인이 만료되었습니다. 다시 로그인해주세요."),
    USER_NOT_FOUND(NOT_FOUND, 1001, "사용자를 찾을 수 없습니다."),
    USER_NOT_AUTHENTICATED(UNAUTHORIZED, 1002, "로그인이 필요한 요청입니다."),
    ACCESS_DENIED(FORBIDDEN, 1003, "접근 권한이 없습니다."),
    ACCESS_TOKEN_INVALID(UNAUTHORIZED, 1004, "유효하지 않은 AccessToken 입니다."),
    INVALID_ROLE_CHANGE(BAD_REQUEST, 1005, "이미 역할이 설정된 사용자입니다."),
    INVALID_ROLE_SELECTION(BAD_REQUEST, 1006, "유효하지 않은 역할입니다."),
    CHILD_NOT_FOUND(NOT_FOUND, 1007, "자녀 정보를 찾을 수 없습니다."),
    PARENT_NOT_FOUND(NOT_FOUND, 1008, "부모 사용자를 찾을 수 없습니다."),
    INVALID_PARENT_EMAIL(BAD_REQUEST, 1009, "부모 계정 이메일이 아닙니다."),
    INVALID_CHILD_USER(BAD_REQUEST, 1010, "자녀만 부모를 연결할 수 있습니다."),
    PARENT_ALREADY_CONNECTED(BAD_REQUEST, 1011, "이미 부모가 연결되어 있습니다."),
    SELF_PARENT_CONNECT_NOT_ALLOWED(BAD_REQUEST, 1012, "본인 이메일로 부모를 연결할 수 없습니다."),
    PIN_NOT_SET(NOT_FOUND, 1013, "PIN번호를 찾을 수 없습니다."),
    PIN_INVALID_PIN(BAD_REQUEST, 1014, "PIN번호가 다릅니다."),

    IMAGE_INVALID_CONTENT_TYPE(BAD_REQUEST, 1015, "지원하지 않는 이미지 형식입니다."),
    IMAGE_FILE_SIZE_EXCEEDED(BAD_REQUEST, 1016, "이미지 파일 크기 제한을 초과했습니다."),
    IMAGE_EXTENSION_MISMATCH(BAD_REQUEST, 1017, "contentType과 확장자가 일치하지 않습니다."),

    ALLOWANCE_NOT_SET(BAD_REQUEST, 1018, "정기 용돈이 설정되지 않았습니다."),
    INVALID_PAYMENT_DAY(BAD_REQUEST, 1019, "용돈 지급일은 1일부터 28일 사이여야 합니다."),

    PARENT_QUEST_NOT_FOUND(NOT_FOUND, 1020,"존재하지 않는 심부름입니다."),
    DUPLICATE_CHILD_QUEST(BAD_REQUEST, 1021,"이미 대기 중인 심부름이 존재합니다."),
    CHILD_QUEST_NOT_FOUND(NOT_FOUND, 1022,"취소할 대기 중 심부름이 존재하지 않습니다."),
    INVALID_QUEST_STATUS(BAD_REQUEST, 1023, "유효하지 않은 심부름 상태입니다."),
    INVALID_QUEST_STATUS_CHANGE(BAD_REQUEST, 1024, "변경할 수 없는 심부름 상태입니다."),
    INVALID_REVIEW_REQUEST_STATUS(BAD_REQUEST, 1025, "리뷰 요청이 가능한 심부름 상태가 아닙니다."),

    DEMAND_DEPOSIT_ACCOUNT_NOT_FOUND(NOT_FOUND, 2000, "수시입출금 계좌를 찾을 수 없습니다."),
    INVALID_DATE_RANGE(BAD_REQUEST, 2001, "조회 시작일은 종료일보다 이후일 수 없습니다."),
    INVALID_TRANSFER_ACCOUNT(BAD_REQUEST, 2002, "출금 계좌와 입금 계좌는 같을 수 없습니다."),
    FORBIDDEN_ACCOUNT_ACCESS(FORBIDDEN, 2003, "해당 출금 계좌에 대한 접근 권한이 없습니다."),


    INVALID_TRANSACTION_TYPE(BAD_REQUEST, 3001, "유효하지 않은 거래 구분입니다."),
    INVALID_SORT_TYPE(BAD_REQUEST, 3002, "유효하지 않은 정렬 방식입니다."),

    INVALID_GRANARY_TYPE(BAD_REQUEST, 4000,"유효하지 않은 보상 요청입니다."),
    DEPOSIT_NOT_FOUND(NOT_FOUND, 5000, "예금 상품을 찾을 수 없습니다."),
    CHILD_DEPOSIT_NOT_FOUND(NOT_FOUND, 5001, "가입한 예금 정보를 찾을 수 없습니다."),
    DEPOSIT_PRODUCT_MATCH_NOT_FOUND(NOT_FOUND, 5002, "매칭되는 외부 예금 상품을 찾을 수 없습니다."),
    DUPLICATE_ACTIVE_DEPOSIT(CONFLICT, 5003, "이미 가입한 예금 상품입니다."),
    DEPOSIT_ACCOUNT_NOT_FOUND(NOT_FOUND, 5004, "가입한 예금 계좌를 찾을 수 없습니다."),
    ACTIVE_CHILD_DEPOSIT_NOT_FOUND(NOT_FOUND, 5005, "활성 상태의 가입 예금 정보를 찾을 수 없습니다."),
    INVALID_DEPOSIT_AMOUNT_RANGE(BAD_REQUEST, 5006, "예금 가입 금액이 상품 가입 가능 범위를 벗어났습니다."),

    SAVING_NOT_FOUND(NOT_FOUND, 6000, "적금 상품을 찾을 수 없습니다."),
    CHILD_SAVING_NOT_FOUND(NOT_FOUND, 6001, "가입한 적금 정보를 찾을 수 없습니다."),
    SAVING_PRODUCT_MATCH_NOT_FOUND(NOT_FOUND, 6002, "매칭되는 외부 적금 상품을 찾을 수 없습니다."),
    DUPLICATE_ACTIVE_SAVING(CONFLICT, 6003, "이미 가입한 적금 상품입니다."),
    ACTIVE_CHILD_SAVING_NOT_FOUND(NOT_FOUND, 6004, "활성 상태의 가입 적금 정보를 찾을 수 없습니다."),
    SAVING_ACCOUNT_NOT_FOUND(NOT_FOUND, 6005, "가입한 적금 계좌를 찾을 수 없습니다."),
    INVALID_SAVING_AMOUNT_RANGE(BAD_REQUEST, 6006, "적금 가입 금액이 상품 가입 가능 범위를 벗어났습니다."),


    CREDIT_EVENT_NOT_FOUND(NOT_FOUND, 7000, "신용점수 이벤트 정보를 찾을 수 없습니다."),
    INVALID_CREDIT_STATUS(BAD_REQUEST, 7001, "유효하지 않은 신용 상태입니다."),
    INVALID_PAGING_REQUEST(BAD_REQUEST, 7002, "유효하지 않은 페이지 요청입니다."),

    INVALID_CATEGORY(BAD_REQUEST, 7003,"잘못된 카테고리 값입니다."),
    INSUFFICIENT_CREDIT_SCORE(BAD_REQUEST, 7004, "신용점수가 부족하여 가입할 수 없습니다."),

    GMS_OUTPUT_INVALID(NOT_FOUND,8000, "GMS 응답에서 코치 메시지를 추출할 수 없습니다."),
    AI_RESPONSE_EMPTY(INTERNAL_SERVER_ERROR, 8001, "AI 응답이 비어 있습니다."),
    AI_CALL_FAILED(BAD_GATEWAY, 8002, "AI 서버 호출에 실패했습니다."),
    AI_CHAT_CACHE_SAVE_FAILED(INTERNAL_SERVER_ERROR, 8003, "AI 응답 캐시 저장에 실패했습니다."),
    AI_PROMPT_SERIALIZATION_FAILED(INTERNAL_SERVER_ERROR, 8004, "AI 프롬프트 생성 중 직렬화에 실패했습니다."),

    LOAN_RATE_NOT_SET(BAD_REQUEST, 8100, "대출 금리가 설정되지 않았습니다."),
    CHILD_LOAN_NOT_FOUND(NOT_FOUND, 8101, "대출 정보를 찾을 수 없습니다."),
    INVALID_LOAN_STATUS(BAD_REQUEST, 8102, "승인할 수 없는 대출 상태입니다."),
    FORBIDDEN_CHILD_ACCESS(FORBIDDEN, 8103, "해당 자녀에 대한 접근 권한이 없습니다."),
    INVALID_LOAN_REPAYMENT_AMOUNT(BAD_REQUEST, 8104, "남은 대출 금액을 초과하여 상환할 수 없습니다."),

    DEMO_ERROR(BAD_REQUEST, 9999, "데모 에러입니다."),
    ;

    private final HttpStatus status;
    private final int code;
    private final String message;

}
