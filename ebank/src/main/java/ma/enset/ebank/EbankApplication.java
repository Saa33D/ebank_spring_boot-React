package ma.enset.ebank;

import ma.enset.ebank.entities.AppUser;
import ma.enset.ebank.entities.BankAccount;
import ma.enset.ebank.entities.Client;
import ma.enset.ebank.enums.AccountStatus;
import ma.enset.ebank.enums.Role;
import ma.enset.ebank.repositories.AppUserRepository;
import ma.enset.ebank.repositories.BankAccountRepository;
import ma.enset.ebank.repositories.ClientRepository;
import org.springframework.boot.CommandLineRunner;
import org.springframework.boot.SpringApplication;
import org.springframework.boot.autoconfigure.SpringBootApplication;
import org.springframework.context.annotation.Bean;
import org.springframework.security.crypto.password.PasswordEncoder;

@SpringBootApplication
public class EbankApplication {

    public static void main(String[] args) {
        SpringApplication.run(EbankApplication.class, args);
    }

    @Bean
    CommandLineRunner seedData(AppUserRepository appUserRepository,
                               ClientRepository clientRepository,
                               BankAccountRepository bankAccountRepository,
                               PasswordEncoder passwordEncoder) {
        return args -> {
            if (appUserRepository.count() > 0) {
                return; // base déjà initialisée
            }

            // Mot de passe Admin
            String rawPassword = "1234";
            String encodedPassword = passwordEncoder.encode(rawPassword);


            // -------- AGENT DE GUICHET --------
            AppUser agent = AppUser.builder()
                    .username("agent1")
                    .password(encodedPassword)
                    .role(Role.AGENT_GUICHET)
                    .active(true)
                    .client(null)
                    .build();
            appUserRepository.save(agent);

            System.out.println("========== SEED eBank ==========");
            System.out.println("Comptes créés :");
            System.out.println("- AGENT_GUICHET: agent1 / mot de passe: " + rawPassword);
            System.out.println("=================================");
        };
    }
}
