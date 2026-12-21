import type { ChangeEvent } from "react"

interface SettingsProps {
    weight: number;
    setWeight: (weight: number) => void;
    oneRm: number;
    setOneRm: (oneRm: number) => void;
}

export function Settings(props: SettingsProps) {
    const EventHandler = (event: ChangeEvent<HTMLInputElement>) => {
        const { name, value } = event.currentTarget;

        if (name == "onerm") {
            props.setOneRm(Number(value));
        } else {
            props.setWeight(Number(value));
        }
    }

    return (
        <div className='settings'>
            <form>
                <div>
                    <label htmlFor="onerm">OneRM (kg)</label>
                    <input id="onerm" name="onerm" type="number" value={props.oneRm} onChange={EventHandler}></input>
                </div>
                <div>
                    <label htmlFor="weight">Target Weight (kg)</label>
                    <input id="weight" name="weight" type="number" value={props.weight} onChange={EventHandler}></input>
                </div>
            </form>
        </div>
    )
}