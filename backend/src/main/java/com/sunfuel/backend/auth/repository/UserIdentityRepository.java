package com.sunfuel.backend.auth.repository;

import com.sunfuel.backend.auth.entity.AuthProvider;
import com.sunfuel.backend.auth.entity.UserIdentity;
import org.springframework.data.jpa.repository.JpaRepository;

import java.util.Optional;
import java.util.UUID;

public interface UserIdentityRepository extends JpaRepository<UserIdentity, UUID> {

    Optional<UserIdentity> findByProviderAndProviderUserId(
        AuthProvider provider,
        String providerUserId
    );

    boolean existsByProviderAndProviderUserId(
        AuthProvider provider,
        String providerUserId
    );
}