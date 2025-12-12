package ma.enset.ebank.dto;

import lombok.Data;
import ma.enset.ebank.entities.BankOperation;

import java.util.List;

@Data
public class AccountDashboardDto {
    private Long accountId;
    private String rib;
    private double solde;
    private List<BankOperation> lastOperations;
}
