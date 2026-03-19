package site.yongdonfarm.user.service;

import lombok.RequiredArgsConstructor;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;
import site.yongdonfarm.external.ssafy.client.SsafyMemberClient;
import site.yongdonfarm.external.ssafy.dto.request.SsafyAuthRequest;
import site.yongdonfarm.external.ssafy.dto.response.SsafyAuthResponse;
import site.yongdonfarm.external.ssafy.factory.SsafyCommonFactory;
import site.yongdonfarm.user.entity.User;
import site.yongdonfarm.user.repository.UserRepository;

@Service
@RequiredArgsConstructor
@Transactional(readOnly = true)
public class UserService {
    private final UserRepository userRepository;
    private final SsafyMemberClient ssafyMemberClient;
    private final SsafyCommonFactory ssafyCommonFactory;

    @Transactional
    public User findOrCreateBySocialId(String socialId, String email, String profileImageUrl) {
        User user = userRepository.findBySocialId(socialId)
                .map(existingUser -> {
                    existingUser.syncKakaoProfile(email, profileImageUrl);
                    return existingUser;
                })
                .orElseGet(() -> userRepository.save(
                        User.createGuest(socialId, email, profileImageUrl, 1)
                ));

        if (user.getUserKey() == null) {
            String ssafyUserId = createSsafyUserId(user.getEmail(), user.getVersion());
            String userKey = getOrCreateSsafyUserKey(ssafyUserId);
            user.assignUserKey(userKey);
        }

        return user;
    }

    private String createSsafyUserId(String email, Integer version) {
        int atIndex = email.indexOf("@");

        String localPart = email.substring(0, atIndex);
        String domainPart = email.substring(atIndex);

        return localPart + "_ver" + version + domainPart;
    }

    private String getOrCreateSsafyUserKey(String ssafyUserId) {
        SsafyAuthRequest request = ssafyCommonFactory.createAuthRequest(ssafyUserId);

        try {
            SsafyAuthResponse response = ssafyMemberClient.searchMember(request);
            return response.userKey();
        } catch (Exception e) {
            SsafyAuthResponse response = ssafyMemberClient.createMember(request);
            return response.userKey();
        }
    }
}
