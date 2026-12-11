import  type { TransactionCategory } from "../types/types.ts";

export const categories: TransactionCategory[] = [
    {
        id:"salary",
        name:"Salary",
        type:"income",
        icon: "BriefcaseBusiness"

    },
    {
        id:"freelance",
        name:"Freelance",
        type:"income",
        icon: "Laptop"
    },
    {
        id:"investments",
        name:"Investments & Savings",
        type:"income",
        icon: "ChartNoAxesCombined"
    },
    {
        id:"buisness",
        name:"Buisness",
        type:"income", 
        icon: "Store"      
    },
    {
        id:"other-income",
        name:"Other Income",
        type:"income",
        icon: "CircleDollarSign"
    },
    {
        id:"food",
        name:"Food",
        type:"expense",  
        icon:"utensils"
    },
    {
        id:"transportation",
        name:"fuel",
        type:"expense",
        icon: "Car"
    },
    {
        id:"shopping",
        name:"Shopping",
        type:"expense",
        icon: "ShoppingBag"
    },
    {
        id:"bills",
        name:"Recharge & Bills ",
        type:"expense",
        icon: "Receipt"
    },
    {
        id:"health",
        name:"Healthcare",
        type:"expense",
        icon: "HeartPulse"
    },
    {
        id:"entertainment",
        name:"Entertainment",
        type:"expense",
        icon: "Film"
    },
    {
        id:"education",
        name:"Education",
        type:"expense",
        icon: "GraduationCap"
    },
    {
        id:"travel",
        name:"Travel",
        type:"expense",
        icon: "Plane"

    },
    {
        id:"other-expense",
        name:"Other Expense",
        type:"expense",
        icon: "Wallet"
    }

];