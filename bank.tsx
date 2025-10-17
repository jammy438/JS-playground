// DAY 1 CHALLENGES - COMPLETE ALL IN 5 HOURS
// Time yourself on each challenge!

// ========================================
// CHALLENGE 1: COMPOUND INTEREST CALCULATOR (30 mins)
// ========================================

const accounts = [
  { id: 1, balance: 1000, rate: 0.05, years: 2, type: 'savings' },
  { id: 2, balance: 5000, rate: 0.03, years: 5, type: 'premium' },
  { id: 3, balance: 2500, rate: 0.04, years: 3, type: 'savings' },
  { id: 4, balance: 10000, rate: 0.025, years: 10, type: 'fixed' }
];

interface Accounts {
    id: number;
    balance: number;
    rate: number;
    years: number;
    type: string;
    compoundFrequency: number;
}
// TODO: Implement these functions
function calculateCompoundInterest(principal: number, rate: number, time: number, compoundFrequency = 1): number {
  // Formula: A = P(1 + r/n)^(nt)
  // Your implementation here
  const interest = (principal* (1 + rate/compoundFrequency) ** (compoundFrequency * time))-principal
  return interest
}

function processAccounts(accounts: Accounts[]) {
    // Calculate final amounts, sort by profitability, filter by criteria
    // Your implementation here
    const mapFinalAmount= accounts.map(acc => ({...acc,
        interest: acc.balance + calculateCompoundInterest(acc.balance, acc.rate, acc.years)}))

     const sortDescend = mapFinalAmount.sort((a,b)=>a.interest - b.interest)
     
     return sortDescend
  }
console.log('processAccounts()')

interface ProcessAccounts extends Accounts {
    interest: number;
}
function findBestInvestment(accountsWithInterest: ProcessAccounts[], minYears: number, maxYears: number): ProcessAccounts[] {
    // Find account with highest return in given time range
    // pull out final amount and time frame, divide final amount by time frame, then compare so a>b
    // Your implementation here

    function highestReturn(years: number, interest: number): number {
        return interest / years;
    }
    
    
    const bestInvestment = accountsWithInterest.map(pacc => ({...pacc,
        yearlyReturn: highestReturn(pacc.years, pacc.interest)}))
            return bestInvestment
  }
