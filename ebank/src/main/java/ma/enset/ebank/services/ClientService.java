package ma.enset.ebank.services;

import ma.enset.ebank.dto.CreateClientRequest;
import ma.enset.ebank.dto.UpdateClientRequest;
import ma.enset.ebank.entities.Client;

import java.util.List;

public interface ClientService {

    Client addClient(CreateClientRequest request) throws Exception;

    List<Client> getAllClients();

    Client getClientById(Long id) throws Exception;

    Client updateClient(Long id, UpdateClientRequest request) throws Exception;

    void deleteClient(Long id) throws Exception;
}
