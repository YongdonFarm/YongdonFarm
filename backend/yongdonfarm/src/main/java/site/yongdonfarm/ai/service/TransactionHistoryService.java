package site.yongdonfarm.ai.service;

import lombok.RequiredArgsConstructor;
import org.springframework.stereotype.Service;
import site.yongdonfarm.ai.client.TransactionClient;
import site.yongdonfarm.security.oauth2.AuthenticatedUser;

import java.util.List;

@Service
@RequiredArgsConstructor
public class TransactionHistoryService {

    private final TransactionClient transactionClient;

    public String getTodayHistoryText(AuthenticatedUser auth) {
        List<TransactionClient.MockTransaction> transactions = transactionClient.getRecentTransactions();

        if (transactions == null || transactions.isEmpty()) {
            return "";
        }

        StringBuilder sb = new StringBuilder();

        for (TransactionClient.MockTransaction transaction : transactions) {
            sb.append(format(transaction)).append("\n");
        }

        sb.setLength(sb.length() - 1);
        return sb.toString();
    }

    private String format(TransactionClient.MockTransaction transaction) {
        return transaction.tradeAt()
                + ", "
                + transaction.amount()
                + "원, "
                + transaction.balance()
                + "원, "
                + transaction.description();
    }
}
