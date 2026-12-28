package com.network.gather.security;

import com.network.gather.entity.User;

import java.util.List;

public final class AccountPrincipal extends org.springframework.security.core.userdetails.User {
    private final Long id;

    public AccountPrincipal(User user) {
        super(user.getEmail(), user.getPasswordHash(), List.of());
        this.id = user.getId();
    }

    public Long id() {
        return id;
    }
}
