package site.yongdonfarm.demand_deposit.entity;

import jakarta.persistence.*;
import lombok.Builder;
import lombok.Getter;
import lombok.NoArgsConstructor;
import site.yongdonfarm.common.entity.BaseEntity;

import static lombok.AccessLevel.PRIVATE;
import static lombok.AccessLevel.PROTECTED;

@Entity
@Getter
@Table(name = "demand_deposit")
@NoArgsConstructor(access = PROTECTED)
public class DemandDeposit extends BaseEntity {

    @Id
    @Column(name = "demand_deposit_product_id")
    private String id;

    @Builder(access = PRIVATE)
    private DemandDeposit(String id) {
        this.id = id;
    }

    public static DemandDeposit createDemandDeposit(String id) {
        return DemandDeposit.builder()
                .id(id)
                .build();
    }
}