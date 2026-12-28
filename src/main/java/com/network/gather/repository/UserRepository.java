package com.network.gather.repository;
import com.network.gather.entity.User;
import org.springframework.data.jpa.repository.JpaRepository;

import java.util.Optional;

public interface UserRepository extends JpaRepository<User,Long> {
    boolean existsByEmailIgnoreCase(String email);
    Optional<User> findByEmailAndPasswordHashIsNotNull(String email);
}
