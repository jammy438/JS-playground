interface Loan {
    id: number;
    balance: number;
    rate: number;
    years: number;
    type: 'high-risk' | 'low-risk';
    compoundFrequency?: number;
}

interface Client {
    id: number;
    name: string;
    loans: Loan[];
}

// Sample data
const clients: Client[] = [
    {
        id: 1,
        name: 'Alice',
        loans: [
            { id: 101, balance: 1000, rate: 0.08, years: 2, type: 'high-risk' },
            { id: 102, balance: 5000, rate: 0.05, years: 3, type: 'low-risk' }
        ]
    },
    {
        id: 2,
        name: 'Bob',
        loans: [
            { id: 201, balance: 3000, rate: 0.07, years: 4, type: 'high-risk' },
            { id: 202, balance: 2000, rate: 0.04, years: 5, type: 'low-risk' }
        ]
    }
];

// Utility function
function calculateCompoundInterest1(principal: number, rate: number, time: number, compoundFrequency = 1): number {
    return principal * (1 + rate / compoundFrequency) ** (compoundFrequency * time) - principal;
}

// TODO: Implement this function
function analyzeClients(clients: Client[], riskThreshold: number) {
    // Steps:
    // 1. Map: calculate total interest for each loan
    // Pseudo code: iterate through both loans for both clients. using calc compound interest
    function totalInterestforEachLoan(clients: Client[]) {
        const mapTotalInterest=clients.map(client => ({...client,
            loans: client.loans.map(loan => ({
            interest: calculateCompoundInterest1(loan.balance, loan.rate, loan.years)}
        ))}
        ))
            return totalInterestforEachLoan
        }

    // 2. Map: calculate total interest per client
    // add total interst per client
    //
    function totalInterestPerClient(client: Client[]) {
        const mapInterestPerClient=client => ({...client,


        })

    }
    // 3. Map: count high-risk loans per client
    // 4. Filter or flag: clients where high-risk loans exist AND total interest < riskThreshold
    // 5. Sort clients by total interest descending
    // 6. Return summary:
    //    { name, totalInterest, highRiskLoanCount, isRisky }
}

console.log(analyzeClients(clients, 1000));
