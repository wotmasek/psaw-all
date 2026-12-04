import { useState } from "react"
import type { Guest } from "../types"
import type { ChangeEvent, FormEvent } from "react";

function validateName(name: string) {
    const nameParts = name.trim().split(/\s+/);
    return nameParts.length >= 2 && nameParts.every(part => /^\p{L}+(?:[-'][\p{L}]+)*$/u.test(part));
}

function validateEmail(email: string) {
    const regex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    return regex.test(email);
}

function validatePhone(phone: string) {
    const normalizedPhone = phone.replace(/[\s-]/g, "");
    return /^(?:\+?48)?\d{9}$/.test(normalizedPhone);
}

function validateTicketType(ticket: string) {
    if (ticket == "Standard" || 
        ticket == "Student" ||
        ticket == "VIP" || 
        ticket == "Premium" ||
        ticket == "Speaker") {
        return true 
    } 

    return false
}

function validateFields(guest: Omit<Guest, "id">) {
    if (validateName(guest.name) && 
    validateEmail(guest.email) && 
    validatePhone(guest.phone) && 
    validateTicketType(guest.ticketType)) {
        return true
    }

    return false
}

export function AddGuestItem(props: any) {
    const [guest, setGuest] = useState<Omit<Guest, "id">>({
        name: "",
        email: "",
        phone: "",
        ticketType: "Standard",
    });
    const [submitted, setSubmitted] = useState(false);

    const getValidationClass = (value: string, isValid: boolean) => {
        if (!value && !submitted) {
            return "";
        }

        return isValid ? "is-valid" : "is-invalid";
    };

    const ChangeGuest = (event: ChangeEvent<HTMLInputElement | HTMLSelectElement>) => {
        const { name, value } = event.currentTarget; 

        setGuest(previous => ({
            ...previous,
            [name]: value,
        }));
    }

    const PushGuest = (event: FormEvent<HTMLFormElement>) => {
        event.preventDefault();
        setSubmitted(true);

        if (validateFields(guest)) {
            props.AddGuest(guest); 
        } else (
            alert("Niepoprawne dane :(")
        )
    }

    return (
        <div className="col-lg-4">
        <section className="card shadow-sm p-4">
            <h2 className="h5 fw-bold mb-3">
            Dodaj uczestnika
            </h2>

            <form onSubmit={PushGuest}>

            <div className="mb-3">
                <label className="form-label">
                Imię i nazwisko
                </label>
                <input
                type="text"
                className={`form-control ${getValidationClass(guest.name, validateName(guest.name))}`}
                placeholder="Jan Kowalski"
                name="name"
                onChange={ChangeGuest}
                />
                <div className="invalid-feedback">
                Podaj poprawne imię i nazwisko.
                </div>
            </div>

            <div className="mb-3">
                <label className="form-label">
                Email
                </label>
                <input
                type="email"
                className={`form-control ${getValidationClass(guest.email, validateEmail(guest.email))}`}
                name="email"
                onChange={ChangeGuest}
                />
                <div className="invalid-feedback">
                Podaj poprawny email.
                </div>
            </div>

            <div className="mb-3">
                <label className="form-label">
                Numer Telefonu 
                </label>
                <input
                type="tel"
                className={`form-control ${getValidationClass(guest.phone, validatePhone(guest.phone))}`}
                name="phone"
                onChange={ChangeGuest}
                />
                <div className="invalid-feedback">
                Podaj poprawny numer telefonu.
                </div>
            </div>

            <div className="mb-3">
                <label className="form-label">
                Rodzaj biletu 
                </label>
                <select name="ticketType" className="form-select" value={guest.ticketType} onChange={ChangeGuest}>
                    <option value="Standard">Standard</option>
                    <option value="Student">Student</option>
                    <option value="VIP">VIP</option>
                    <option value="Premium">Premium</option>
                    <option value="Speaker">Speaker</option>
                </select>
            </div>


            {/* TODO: Registration form */}

            <button
                type="submit"
                className="btn btn-primary w-100"
            >
                Dodaj uczestnika
            </button>

            </form>
        </section>
        </div>
    ) 
}