package ma.enset.ebank.services.impl;

import lombok.RequiredArgsConstructor;
import ma.enset.ebank.dto.CreateClientRequest;
import ma.enset.ebank.dto.UpdateClientRequest;
import ma.enset.ebank.entities.Client;
import ma.enset.ebank.repositories.ClientRepository;
import ma.enset.ebank.services.ClientService;
import org.springframework.stereotype.Service;

import java.util.List;

@Service
@RequiredArgsConstructor
public class ClientServiceImpl implements ClientService {

    private final ClientRepository clientRepository;

    @Override
    public Client addClient(CreateClientRequest request) throws Exception {
        // RG4: CIN unique
        if (clientRepository.existsByCin(request.getCin())) {
            throw new Exception("Un client avec ce CIN existe déjà");
        }

        // RG6: email unique
        if (clientRepository.existsByEmail(request.getEmail())) {
            throw new Exception("Un client avec cet email existe déjà");
        }

        Client client = new Client();
        client.setNom(request.getNom());
        client.setPrenom(request.getPrenom());
        client.setCin(request.getCin());
        client.setDateNaissance(request.getDateNaissance());
        client.setEmail(request.getEmail());
        client.setAdresse(request.getAdresse());
        return clientRepository.save(client);
    }

    @Override
    public List<Client> getAllClients() {
        return clientRepository.findAll();
    }

    @Override
    public Client getClientById(Long id) throws Exception {
        return clientRepository.findById(id)
                .orElseThrow(() -> new Exception("Client introuvable avec id = " + id));
    }

    @Override
    public Client updateClient(Long id, UpdateClientRequest request) throws Exception {
        Client client = clientRepository.findById(id)
                .orElseThrow(() -> new Exception("Client introuvable avec id = " + id));

        // RG4 / RG6 aussi en mise à jour : on vérifie l'unicité CIN et email
        if (!client.getCin().equals(request.getCin()) && clientRepository.existsByCin(request.getCin())) {
            throw new Exception("Un client avec ce CIN existe déjà");
        }
        if (!client.getEmail().equals(request.getEmail()) && clientRepository.existsByEmail(request.getEmail())) {
            throw new Exception("Un client avec cet email existe déjà");
        }

        client.setNom(request.getNom());
        client.setPrenom(request.getPrenom());
        client.setCin(request.getCin());
        client.setDateNaissance(request.getDateNaissance());
        client.setEmail(request.getEmail());
        client.setAdresse(request.getAdresse());

        return clientRepository.save(client);
    }

    @Override
    public void deleteClient(Long id) throws Exception {
        if (!clientRepository.existsById(id)) {
            throw new Exception("Client introuvable avec id = " + id);
        }
        clientRepository.deleteById(id);
    }
}
