package site.yongdonfarm.user.service;

import lombok.RequiredArgsConstructor;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;
import site.yongdonfarm.common.exception.ErrorCode;
import site.yongdonfarm.common.exception.GlobalException;
import site.yongdonfarm.external.ssafy.client.SsafyDemandDepositClient;
import site.yongdonfarm.external.ssafy.client.SsafyMemberClient;
import site.yongdonfarm.external.ssafy.config.SsafyBankProperties;
import site.yongdonfarm.external.ssafy.dto.request.SsafyAuthRequest;
import site.yongdonfarm.external.ssafy.dto.request.demand_deposit.CreateDemandDepositAccountRequest;
import site.yongdonfarm.external.ssafy.dto.request.demand_deposit.InquireDemandDepositAccountListRequest;
import site.yongdonfarm.external.ssafy.dto.response.SsafyAuthResponse;
import site.yongdonfarm.external.ssafy.dto.response.demand_deposit.InquireDemandDepositAccountListResponse;
import site.yongdonfarm.external.ssafy.factory.SsafyCommonFactory;
import site.yongdonfarm.external.ssafy.factory.SsafyDemandDepositRequestFactory;
import site.yongdonfarm.user.entity.Child;
import site.yongdonfarm.user.entity.Role;
import site.yongdonfarm.user.entity.User;
import site.yongdonfarm.user.policy.ParentConnectionPolicy;
import site.yongdonfarm.user.policy.UserRolePolicy;
import site.yongdonfarm.user.repository.ChildRepository;
import site.yongdonfarm.user.repository.UserRepository;

@Service
@RequiredArgsConstructor
@Transactional(readOnly = true)
public class UserService {
    private final UserRepository userRepository;
    private final ChildRepository childRepository;
    private final SsafyMemberClient ssafyMemberClient;
    private final SsafyCommonFactory ssafyCommonFactory;
    private final SsafyDemandDepositClient ssafyDemandDepositClient;
    private final SsafyDemandDepositRequestFactory ssafyDemandDepositRequestFactory;
    private final SsafyBankProperties ssafyBankProperties;

    @Transactional
    public User findOrCreateBySocialId(String socialId, String email, String nickname, String profileImageUrl) {
        User user = userRepository.findBySocialId(socialId)
                .map(existingUser -> {
                    existingUser.syncKakaoProfile(email, nickname, profileImageUrl);
                    return existingUser;
                })
                .orElseGet(() -> userRepository.save(
                        User.createGuest(socialId, email, nickname, profileImageUrl, 1)
                ));

        if (user.getUserKey() == null) {
            String ssafyUserId = createSsafyUserId(user.getEmail(), user.getVersion());
            String userKey = getOrCreateSsafyUserKey(ssafyUserId);
            user.assignUserKey(userKey);
        }

        createDemandDepositAccountIfNeeded(user);

        return user;
    }

    private void createDemandDepositAccountIfNeeded(User user) {
        String userKey = user.getUserKey();

        InquireDemandDepositAccountListRequest inquireRequest =
                ssafyDemandDepositRequestFactory.inquireAccountList(userKey);

        InquireDemandDepositAccountListResponse inquireResponse =
                ssafyDemandDepositClient.inquireAccountList(inquireRequest);

        if (hasDemandDepositAccount(inquireResponse)) {
            return;
        }

        CreateDemandDepositAccountRequest createRequest =
                ssafyDemandDepositRequestFactory.createDemandDepositAccount(
                        userKey,
                        ssafyBankProperties.demandDepositUniqueNo()
                );

        ssafyDemandDepositClient.createDemandDepositAccount(createRequest);
    }

    private boolean hasDemandDepositAccount(InquireDemandDepositAccountListResponse response) {
        return response.rec() != null && !response.rec().isEmpty();
    }

    @Transactional
    public User updateRole(Long userId, Role role) {
        User user = userRepository.findById(userId)
                .orElseThrow(() -> new GlobalException(ErrorCode.USER_NOT_FOUND));

        UserRolePolicy.validateRoleChange(user, role);

        user.updateRole(role);

        if (role == Role.ROLE_CHILD) {
            createChildIfNeeded(user);
        }

        return user;
    }

    @Transactional
    public void connectParentByEmail(Long childUserId, String parentEmail) {
        User childUser = userRepository.findById(childUserId)
                .orElseThrow(() -> new GlobalException(ErrorCode.USER_NOT_FOUND));

        User parentUser = userRepository.findByEmail(parentEmail)
                .orElseThrow(() -> new GlobalException(ErrorCode.PARENT_NOT_FOUND));

        Child child = childRepository.findById(childUserId)
                .orElseThrow(() -> new GlobalException(ErrorCode.CHILD_NOT_FOUND));

        ParentConnectionPolicy.validate(childUser, parentUser, child);

        child.connectParent(parentUser);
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

    private void createChildIfNeeded(User user) {
        if (childRepository.existsById(user.getId())) {
            return;
        }

        childRepository.save(Child.create(user));
    }

    @Transactional
    public void setPinNumber(Long userId, String pin) {
        User user = userRepository.findById(userId)
                .orElseThrow(() -> new GlobalException(ErrorCode.USER_NOT_FOUND));
        user.updatePin(pin);
    }

    @Transactional
    public void checkPinNumber(Long userId, String pin) {
        User user = userRepository.findById(userId)
                .orElseThrow(() -> new GlobalException(ErrorCode.USER_NOT_FOUND));
        String targetpin = user.getPin();

        if (targetpin == null) {
            throw new GlobalException(ErrorCode.PIN_NOT_SET);
        }
        if (!targetpin.equals(pin)) {
            throw new GlobalException(ErrorCode.PIN_INVALID_PIN);
        }
    }
}
