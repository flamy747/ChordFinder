import "./ListItem.css";
import {numberToNote} from "../assets/chords.js";

function ListChord({name, chord}) {

    //const whiteKeys = [1,3,5,6,8,10,12,13,15,17,18,20,22,24];
    const blackKeys = [2,4,7,9,11,14,16,19,21,23];

    const keys = Array.from({length: 24}, (_,i)=>i+1);

    return (
        <div className="list-item">
            <div className="name">{name}</div>

            <div className="keyboard">

                {keys.map((note, index) => {
                    const isBlack = blackKeys.includes(note);
                    const isActive = chord.includes(note);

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


                {
                //{ "test" + (1 === 2 ? " abc" : "")}
                    // {{left: ((note - 1) * 48 - 16) + "px"}}

                /*[].map(note => (
                <p key={note} className={"list-item" + (chord.includes(note) ? " list-item-active" : "")}>{note} = {chord.includes(note) ? "Ja" : "Nein"}</p>
                ))*/
                }

            </div>

        </div>
    )
}

export default ListChord