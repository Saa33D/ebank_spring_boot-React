package ma.enset.ebank.services;

import ma.enset.ebank.dto.CreateBankAccountRequest;
import ma.enset.ebank.dto.UpdateBankAccountRequest;
import ma.enset.ebank.entities.BankAccount;

import java.util.List;

public interface BankAccountService {

    BankAccount createAccount(CreateBankAccountRequest request);

    BankAccount updateAccount(Long accountId, UpdateBankAccountRequest request);

    boolean deleteAccount(Long accountId);

    BankAccount getAccountById(Long accountId);

    List<BankAccount> getAllAccounts();
}
