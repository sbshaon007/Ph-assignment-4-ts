"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
//Problem-01: Battery Level Status
const getBatteryStatus = (percentage) => {
    if (percentage >= 0 && percentage <= 20) {
        return `Low`;
    }
    else if (percentage >= 21 && percentage <= 50) {
        return `Medium`;
    }
    else if (percentage >= 51 && percentage <= 90) {
        return `High`;
    }
    else {
        return `Full`;
    }
};
const formatBookingConfirmation = (booking) => {
    const { name, guests, time } = booking;
    return `${name}'s table for ${guests} guests is confirmed at ${time}.`;
};
//Problem-03: Weekly Expense Tracker
const calculateWeeklyTotal = (expenses) => {
    if (expenses.length === 0) {
        return 0;
    }
    ;
    const result = expenses.reduce((accu, expense) => accu + expense, 0);
    return result;
};
const getTrafficAction = (light) => {
    if (light === `red`) {
        return `Stop`;
    }
    else if (light === `yellow`) {
        return `Slow Down`;
    }
    else {
        return `Go`;
    }
};
const getQuizSummary = (scores) => {
    if (scores.length === 0) {
        return { total: 0, average: 0 };
    }
    const total = scores.reduce((accu, score) => accu + score, 0);
    const average = total / scores.length;
    return { total, average };
};
//# sourceMappingURL=final.js.map