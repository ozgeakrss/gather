package com.network.gather.controller;

import com.network.gather.entity.User;
import com.network.gather.security.AccountPrincipal;
import com.network.gather.service.UserService;
import org.springframework.security.core.annotation.AuthenticationPrincipal;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.PutMapping;
import org.springframework.web.bind.annotation.RequestBody;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RestController;

@RestController
@RequestMapping("/api/users/me")
public class UserController {
    private final UserService userService;

    public UserController(UserService userService) {
        this.userService = userService;
    }

    @GetMapping
    public Profile getProfile(@AuthenticationPrincipal AccountPrincipal account) {
        return Profile.from(userService.getProfile(account.id()));
    }

    @PutMapping
    public Profile updateProfile(@AuthenticationPrincipal AccountPrincipal account, @RequestBody ProfileUpdate request) {
        return Profile.from(userService.updateProfile(account.id(), request.name(), request.username(), request.email()));
    }

    public record ProfileUpdate(String name, String username, String email) {
    }

    public record Profile(Long id, String name, String username, String email) {
        static Profile from(User user) {
            return new Profile(user.getId(), user.getName(), user.getUsername(), user.getEmail());
        }
    }
}
