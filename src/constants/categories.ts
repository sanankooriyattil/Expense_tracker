import  type { TransactionCategory } from "../types/types.ts";

export const categories: TransactionCategory[] = [
    {
        id:"salary",
        name:"Salary",
        type:"income"

    },
    {
        id:"freelance",
        name:"Freelance",
        type:"income"
    },
    {
        id:"investments",
        name:"Investments & Savings",
        type:"income"
    },
    {
        id:"buisness",
        name:"Buisness",
        type:"income"       
    },
    {
        id:"other-income",
        name:"Other Income",
        type:"income"
    },
    {
        id:"food",
        name:"Food",
        type:"expense"  
    },
    {
        id:"transportation",
        name:"fuel",
        type:"expense"
    },
    {
        id:"shopping",
        name:"Shopping",
        type:"expense"
    },
    {
        id:"bills",
        name:"Recharge & Bills ",
        type:"expense"
    },
    {
        id:"health",
        name:"Healthcare",
        type:"expense"
    },
    {
        id:"entertainment",
        name:"Entertainment",
        type:"expense"
    },
    {
        id:"education",
        name:"Education",
        type:"expense"
    },
    {
        id:"travel",
        name:"Travel",
        type:"expense"
    },
    {
        id:"other-expense",
        name:"Other Expense",
        type:"expense"
    }

];