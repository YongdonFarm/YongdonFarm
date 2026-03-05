## 2026-03-05

### 프로젝트 진행상황
- ERD 피드백

### 기술적 회고
- Enum vs 공통 코드 테이블 (Lookup Table)
    - 상태값을 ENUM 이나 문자열로 직접 지정하는 대신에 공통 코드 테이블을 만들어 관리
    ```sql
    code_group
        ↓
    code_detail
        ↓
    각 도메인 테이블 FK
    ```