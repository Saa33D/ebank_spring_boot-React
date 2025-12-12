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

            // Mot de passe commun pour les comptes de démo
            String rawPassword = "1234";
            String encodedPassword = passwordEncoder.encode(rawPassword);

            // -------- CLIENT 1 --------
            Client client1 = Client.builder()
                    .nom("Dupont")
                    .prenom("Jean")
                    .cin("CIN001")
                    .dateNaissance("1990-01-01")
                    .email("jean.dupont@example.com")
                    .adresse("10 Rue de la Paix, Rabat")
                    .build();
            client1 = clientRepository.save(client1);

            AppUser userClient1 = AppUser.builder()
                    .username("client1")
                    .password(encodedPassword)
                    .role(Role.CLIENT)
                    .active(true)
                    .client(client1)
                    .build();
            userClient1 = appUserRepository.save(userClient1);

            BankAccount account1 = BankAccount.builder()
                    .rib("RIB001234567890")
                    .solde(10000.0)
                    .status(AccountStatus.OUVERT)
                    .client(client1)
                    .build();
            bankAccountRepository.save(account1);

            // -------- CLIENT 2 --------
            Client client2 = Client.builder()
                    .nom("Martin")
                    .prenom("Sophie")
                    .cin("CIN002")
                    .dateNaissance("1992-05-10")
                    .email("sophie.martin@example.com")
                    .adresse("20 Avenue Hassan II, Casablanca")
                    .build();
            client2 = clientRepository.save(client2);

            AppUser userClient2 = AppUser.builder()
                    .username("client2")
                    .password(encodedPassword)
                    .role(Role.CLIENT)
                    .active(true)
                    .client(client2)
                    .build();
            userClient2 = appUserRepository.save(userClient2);

            BankAccount account2 = BankAccount.builder()
                    .rib("RIB009876543210")
                    .solde(5000.0)
                    .status(AccountStatus.OUVERT)
                    .client(client2)
                    .build();
            bankAccountRepository.save(account2);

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
            System.out.println("- CLIENT: client1 / mot de passe: " + rawPassword);
            System.out.println("- CLIENT: client2 / mot de passe: " + rawPassword);
            System.out.println("- AGENT_GUICHET: agent1 / mot de passe: " + rawPassword);
            System.out.println("=================================");
        };
    }
}
