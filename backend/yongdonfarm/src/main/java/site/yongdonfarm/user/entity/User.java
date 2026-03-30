package site.yongdonfarm.user.entity;

import jakarta.persistence.*;
import lombok.Builder;
import lombok.Getter;
import lombok.NoArgsConstructor;
import site.yongdonfarm.common.entity.BaseEntity;

import static jakarta.persistence.GenerationType.*;
import static lombok.AccessLevel.*;
import static site.yongdonfarm.user.entity.Role.*;

@Entity
@Getter
@Table(name = "users")
@NoArgsConstructor(access = PROTECTED)
public class User extends BaseEntity {

    @Id
    @GeneratedValue(strategy = IDENTITY)
    @Column(name = "user_id")
    private Long id;

    @Column(name = "user_key", unique = true)
    private String userKey;

    @Column(name = "social_id", unique = true, nullable = false)
    private String socialId;

    @Column(name = "email", unique = true, nullable = false)
    private String email;

    @Column(name = "nickname", nullable = false)
    private String nickname;

    @Column(name = "pin")
    private String pin;

    @Column(name = "profile_image_url", nullable = false)
    private String profileImageUrl;

    @Enumerated(EnumType.STRING)
    @Column(name = "role", nullable = false)
    private Role role;

    @Column(name = "version", nullable = false)
    private Integer version;

    @Builder(access = PRIVATE)
    private User(String socialId, String email, String nickname, String pin, String profileImageUrl, Role role, Integer version) {
        this.socialId = socialId;
        this.email = email;
        this.nickname = nickname;
        this.pin = pin;
        this.profileImageUrl = profileImageUrl;
        this.role = role;
        this.version = version;
    }

    public static User createGuest(String socialId, String email, String nickname, String profileImageUrl, Integer version) {
        return User.builder()
                .socialId(socialId)
                .email(email)
                .nickname(nickname)
                .profileImageUrl(profileImageUrl)
                .role(ROLE_GUEST)
                .version(version)
                .build();
    }

    public void syncKakaoProfile(String email, String nickname, String profileImageUrl) {
        this.email = email;
        this.nickname = nickname;
        this.profileImageUrl = profileImageUrl;
    }

    public void assignUserKey(String userKey) {
        this.userKey = userKey;
    }

    public void updateRole(Role role) {
        this.role = role;
    }

    public void updatePin(String pin) {
        this.pin = pin;
    }

}
