export interface PaymentStrategy {
    validate(): boolean
    pay(amount: number): void;
}