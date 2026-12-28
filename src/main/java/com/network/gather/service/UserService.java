package com.network.gather.service;

import com.network.gather.entity.User;
import com.network.gather.repository.UserRepository;
import com.network.gather.security.AccountPrincipal;
import org.springframework.http.HttpStatus;
import org.springframework.security.core.userdetails.UserDetails;
import org.springframework.security.core.userdetails.UserDetailsService;
import org.springframework.security.core.userdetails.UsernameNotFoundException;
import org.springframework.security.crypto.password.PasswordEncoder;
import org.springframework.stereotype.Service;
import org.springframework.web.server.ResponseStatusException;

import java.util.Locale;
import java.util.regex.Pattern;

@Service
public class UserService implements UserDetailsService {
    private static final Pattern EMAIL_PATTERN = Pattern.compile("[^\\s@]+@[^\\s@]+");

    private final UserRepository userRepository;
    private final PasswordEncoder passwordEncoder;

    public UserService(UserRepository userRepository, PasswordEncoder passwordEncoder) {
        this.userRepository = userRepository;
        this.passwordEncoder = passwordEncoder;
    }

    public synchronized void register(String name, String username, String email, String password) {
        User user = new User();
        updateDetails(user, name, username, email);
        if (password == null || password.isBlank() || password.length() < 8 || password.length() > 128) {
            throw new ResponseStatusException(HttpStatus.BAD_REQUEST, "Şifre 8 ile 128 karakter arasında olmalı.");
        }
        user.setPasswordHash(passwordEncoder.encode(password));
        userRepository.save(user);
    }

    @Override
    public UserDetails loadUserByUsername(String email) {
        return userRepository.findByEmailAndPasswordHashIsNotNull(normalizeEmail(email))
                .map(AccountPrincipal::new)
                .orElseThrow(() -> new UsernameNotFoundException("E-posta veya şifre hatalı."));
    }

    public User getProfile(Long id) {
        return userRepository.findById(id)
                .orElseThrow(() -> new ResponseStatusException(HttpStatus.UNAUTHORIZED, "Oturumunu yeniden aç."));
    }

    public synchronized User updateProfile(Long id, String name, String username, String email) {
        User user = getProfile(id);
        updateDetails(user, name, username, email);
        return userRepository.save(user);
    }

    private void updateDetails(User user, String name, String username, String email) {
        String cleanName = name == null ? "" : name.strip();
        String cleanUsername = username == null ? "" : username.strip();
        String cleanEmail = normalizeEmail(email);
        if (cleanName.isEmpty() || cleanName.length() > 100
                || cleanUsername.isEmpty() || cleanUsername.length() > 50) {
            throw new ResponseStatusException(HttpStatus.BAD_REQUEST, "Geçerli bir ad soyad ve kullanıcı adı gir.");
        }
        if (cleanEmail.length() > 254 || !EMAIL_PATTERN.matcher(cleanEmail).matches()) {
            throw new ResponseStatusException(HttpStatus.BAD_REQUEST, "Geçerli bir e-posta adresi gir.");
        }
        if (!cleanEmail.equals(user.getEmail()) && userRepository.existsByEmailIgnoreCase(cleanEmail)) {
            throw new ResponseStatusException(HttpStatus.CONFLICT, "Bu e-posta adresi zaten kayıtlı.");
        }
        user.setName(cleanName);
        user.setUsername(cleanUsername);
        user.setEmail(cleanEmail);
    }

    private String normalizeEmail(String email) {
        return email == null ? "" : email.strip().toLowerCase(Locale.ROOT);
    }
}
