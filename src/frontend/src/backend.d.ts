import type { Principal } from "@icp-sdk/core/principal";
export interface Some<T> {
    __kind__: "Some";
    value: T;
}
export interface None {
    __kind__: "None";
}
export type Option<T> = Some<T> | None;
export type Time = bigint;
export interface ContactForm {
    id: bigint;
    name: string;
    email: string;
    message: string;
    timestamp: Time;
    contacted: boolean;
    phone: string;
}
export interface ContactFormInput {
    name: string;
    email: string;
    message: string;
    phone: string;
}
export interface backendInterface {
    getAllForms(): Promise<Array<ContactForm>>;
    getFormById(id: bigint): Promise<ContactForm>;
    getSortedForms(): Promise<Array<ContactForm>>;
    markAsContacted(id: bigint): Promise<void>;
    searchFormsByName(searchText: string): Promise<Array<ContactForm>>;
    submitContactForm(input: ContactFormInput): Promise<bigint>;
}
