import React from "react";
import { Box, Flex, Separator, Stack, Text } from "@chakra-ui/react";

type Transaction = {
  id: number;
  item: string;
  amount: number;
  date: string;
};

export const RecentIncomeTransactionList: React.FC<{
  maxTransactions: number;
}> = ({ maxTransactions }) => {
  const transactionList: Transaction[] = [
    { id: 6, item: "ギフト", amount: 3000, date: "2025-09-28" },
    { id: 5, item: "ボーナス", amount: 15000, date: "2025-09-25" },
    { id: 4, item: "その他収入", amount: 1000, date: "2025-09-20" },
    { id: 3, item: "投資利益", amount: 20000, date: "2025-09-15" },
    { id: 2, item: "副業収入", amount: 5000, date: "2025-09-10" },
    { id: 1, item: "給料", amount: 300000, date: "2025-09-01" },
  ];

  const recentTransactions = transactionList.slice(0, maxTransactions);

  return <TransactionList transactions={recentTransactions} />;
};

export const RecentExpenseTransactionList: React.FC<{
  maxTransactions: number;
}> = ({ maxTransactions }) => {
  const transactionList: Transaction[] = [
    { id: 6, item: "外食", amount: -3000, date: "2025-09-28" },
    { id: 5, item: "交通費", amount: -1200, date: "2025-09-25" },
    { id: 4, item: "娯楽", amount: -4000, date: "2025-09-20" },
    { id: 3, item: "日用品", amount: -3000, date: "2025-09-15" },
    { id: 2, item: "光熱費", amount: -8000, date: "2025-09-10" },
    { id: 1, item: "家賃", amount: -60000, date: "2025-09-01" },
  ];

  const recentTransactions = transactionList.slice(0, maxTransactions);

  return <TransactionList transactions={recentTransactions} />;
};

const TransactionList: React.FC<{ transactions: Transaction[] }> = ({
  transactions,
}) => {
  return (
    <Stack separator={<Separator size="sm" />}>
      {transactions?.map((transaction) => (
        <TransactionListItem key={transaction.id} transaction={transaction} />
      ))}
    </Stack>
  );
};

const TransactionListItem: React.FC<{ transaction: Transaction }> = ({
  transaction,
}) => {
  return (
    <Flex justifyContent="space-between" alignItems="center">
      <Box>
        <Text>{transaction.item}</Text>
        <Text color="gray.400" fontSize="sm">
          {formatDate(transaction.date)}
        </Text>
      </Box>
      <Text
        color={transaction.amount < 0 ? "red.500" : "green.500"}
        fontWeight="bold"
      >
        {transaction.amount.toLocaleString()}円
      </Text>
    </Flex>
  );
};

const formatDate = (dateString: string): string => {
  const parts = dateString.split("-");
  return `${parts[0]}年${parts[1]}月${parts[2]}日`;
};
