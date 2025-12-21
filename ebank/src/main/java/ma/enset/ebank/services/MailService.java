package ma.enset.ebank.services;

public interface MailService {

    void sendCredentialsEmail(String to, String login, String rawPassword);
}
