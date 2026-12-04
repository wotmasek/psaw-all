import { useState } from "react"
import type { Guest } from "../types"

export function AddGuestItem(props: any) {
    const [guest, setGuest] = useState<Guest>();

    const ChangeGuest = (event: React.ChangeEvent) => {
        //event.target.name 
    }

    const PushGuest = () => {
        props.AddGuest(guest); 
    }

    return (
        <div className="col-lg-4">
        <section className="card shadow-sm p-4">
            <h2 className="h5 fw-bold mb-3">
            Dodaj uczestnika
            </h2>

            <form>

            <div className="mb-3">
                <label className="form-label">
                Imię i nazwisko
                </label>
                <input
                type="text"
                className="form-control is-invalid"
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
                className="form-control is-invalid"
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
                className="form-control is-invalid"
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
                <select name="type" onChange={ChangeGuest}>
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
                onSubmit={ PushGuest }
            >
                Dodaj uczestnika
            </button>

            </form>
        </section>
        </div>
    ) 
}