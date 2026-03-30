package site.yongdonfarm.user.repository;

import org.springframework.data.jpa.repository.JpaRepository;
import site.yongdonfarm.user.entity.User;

import java.util.Optional;

public interface UserRepository extends JpaRepository<User, Long> {
    Optional<User> findBySocialId(String socialId);

    Optional<User> findByEmail(String email);
}
