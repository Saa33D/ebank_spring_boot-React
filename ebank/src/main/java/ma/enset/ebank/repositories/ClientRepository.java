package ma.enset.ebank.repositories;

import ma.enset.ebank.entities.Client;
import org.springframework.data.jpa.repository.JpaRepository;

public interface ClientRepository extends JpaRepository<Client, Long> {
    boolean existsByCin(String cin);
    boolean existsByEmail(String email);
}
