import "./ListItem.css";
import {numberToNote} from "../assets/chords.js";

function ListScale({name, scale}) {

    const blackKeys = [2,4,7,9,11,14,16,19,21,23];

    const keys = Array.from({length: 24}, (_,i)=>i+1);

    return (
        <div className="list-item">
            <div className="name">{name}</div>

            <div className="keyboard">

                {keys.map((note, index) => {
                    const isBlack = blackKeys.includes(note);
                    const isActive = scale.includes(note);

                    return (
                        <div
                            key={note}
                            className={`${isBlack ? "key-black" : "key-white"} ${isActive ? "key-active" : ""}`}
                            style={
                                isBlack
                                    ? { left: ((index - 0.75) * 50 + 34) / 1.71 }
                                    : {}
                            }
                        >
                            <div className="key-name">{numberToNote(note)}</div>
                        </div>
                    );
                })}
            </div>

        </div>
    )
}

export default ListScale;