package ma.enset.ebank.services;

import ma.enset.ebank.dto.OperationRequest;
import ma.enset.ebank.dto.TransferRequest;
import ma.enset.ebank.entities.BankOperation;

import java.util.List;

public interface BankOperationService {

    BankOperation debit(Long compteId, OperationRequest request);

    BankOperation credit(Long compteId, OperationRequest request);

    void transfer(TransferRequest request);

    List<BankOperation> getLastOperations(Long compteId);
}
