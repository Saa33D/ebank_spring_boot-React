package ma.enset.ebank.repositories;

import ma.enset.ebank.entities.AppUser;
import ma.enset.ebank.entities.Client;
import org.springframework.data.jpa.repository.JpaRepository;

import java.util.Optional;

public interface AppUserRepository extends JpaRepository<AppUser, Long> {
    Optional<AppUser> findByUsername(String username);
    Optional<AppUser> findByClient(Client client);
}
