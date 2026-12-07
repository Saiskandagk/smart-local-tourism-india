package com.smartlocal.tourism.repository;

import com.smartlocal.tourism.model.AdminAccount;
import org.springframework.data.jpa.repository.JpaRepository;
import java.util.Optional;

public interface AdminAccountRepository extends JpaRepository<AdminAccount, Long> {
    Optional<AdminAccount> findByUserId(Long userId);
}
