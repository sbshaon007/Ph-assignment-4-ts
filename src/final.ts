//Problem-01: Battery Level Status
const getBatteryStatus = (percentage:number):string => {
    if(percentage >= 0 && percentage <= 20){
        return `Low`
    }else if(percentage >= 21 && percentage <= 50){
        return `Medium`
    }else if(percentage >= 51 && percentage <= 90){
        return `High`
    }else{
        return `Full`
    }
};

//Problem-02: Table Booking Confirmation
interface Booking {
    name: string,
    guests: number,
    time: string
}

const formatBookingConfirmation = (booking:Booking):string => {
    const {name, guests, time} = booking;
    return `${name}'s table for ${guests} guests is confirmed at ${time}.`
};

//Problem-03: Weekly Expense Tracker
const calculateWeeklyTotal = (expenses: number[]): number => {
    if (expenses.length === 0) { return 0 };
    const result = expenses.reduce((accu, expense) => accu + expense ,0);
    return result;
};

//Problem-04: Traffic Light Action
type Light = `red` | `yellow` | `green`

const getTrafficAction = (light: Light): string => {
    if (light === `red`) {
        return `Stop`;
    } else if (light === `yellow`) {
        return `Slow Down`
    } else {
        return `Go`
    }
};

//Problem-05: Quiz Score Summary
interface QuizSummary {
    total:number,
    average: number
}

const getQuizSummary = (scores:number[]):QuizSummary => {
    if(scores.length === 0){
        return {total:0, average:0}
    }
    const total =  scores.reduce((accu, score) => accu + score ,0);
    const average = total / scores.length;

    return {total, average}
};