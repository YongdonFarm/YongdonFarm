package site.yongdonfarm.user.service;

import lombok.RequiredArgsConstructor;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;
import site.yongdonfarm.user.entity.User;
import site.yongdonfarm.user.repository.UserRepository;

@Service
@RequiredArgsConstructor
@Transactional(readOnly = true)
public class UserService {
    private final UserRepository userRepository;

    @Transactional
    public User findOrCreateBySocialId(String socialId, String email, String profileImageUrl) {
        return userRepository.findBySocialId(socialId)
                .orElseGet(() -> userRepository.save(User.createGuest(socialId, email, profileImageUrl, 1)));
    }
}
